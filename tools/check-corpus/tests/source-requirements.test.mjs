import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { generateContract } from "../../update-operations/lib/contract/generate.mjs";
import { loadConfig as loadGeneratorConfig } from "../../update-operations/lib/config.mjs";
import { loadConfig } from "../src/config.mjs";
import { compareObligations } from "../src/corpus/enforcement.mjs";
import { sourceObligations } from "../src/corpus/obligations.mjs";
import { schemaReader } from "../src/corpus/source-schema.mjs";
import { editJson, sourceSpec, writeJson } from "./support/fixture-corpus.mjs";
import { checkFixture, codesOf } from "./support/run-check.mjs";

const contractPath = "power-bi/1/operation-contract/operation-contract.json";
const exceptionsFile = "tools/rulings/source-requirement-exceptions.json";
const ref = (name) => ({ $ref: `#/definitions/${name}` });
const definitions = {
  Widget: { type: "object", properties: { settings: ref("Settings"), reference: ref("ByOn"), links: { type: "array", items: ref("Link") } } },
  Settings: { type: "object", required: ["mode", "level"], properties: { mode: { type: "string" }, level: { type: "string" }, note: { type: "string" } } },
  Reference: { type: "object", discriminator: "kind", required: ["kind"], properties: { kind: { type: "string", enum: ["On", "Off"] } } },
  ByOn: { type: "object", allOf: [ref("Reference")], "x-ms-discriminator-value": "On", required: ["id"], properties: { id: { type: "string" } } },
  ByOff: { type: "object", allOf: [ref("Reference")], "x-ms-discriminator-value": "Off", properties: { name: { type: "string" } } },
  Link: { type: "object", required: ["name"], properties: { name: { type: "string" }, target: ref("Target") } },
  Target: { type: "object", required: ["itemId"], properties: { itemId: { type: "string" }, path: { type: "string" } } },
};
const text = (name, required = false, extra = {}) => ({ name, type: "string", required, ...extra });
const soundBody = () => ({
  required: true,
  root: { type: "object" },
  additional_properties_allowed: false,
  members: [
    text("settings.mode"), text("settings.level"), text("settings.note"), text("reference.id"), text("reference.kind", false, { enum_ref: 2 }),
    { name: "links", type: "array", required: false, items: { type: "object", members: [text("name", true), text("target.itemId"), text("target.path")] } },
  ],
  discriminators: [{ path: "reference.kind", ownership: "person_owned", branches: [{ value: "On", members: ["reference.id"], required: ["reference.id"] }] }],
  required_wrappers: [{ path: "settings.mode", when: "parent_present" }, { path: "settings.level", when: "parent_present" }, { path: "links[].target.itemId", when: "parent_present" }],
});

function withBody(root, change = (body) => body) {
  editJson(root, sourceSpec, (spec) => {
    const operation = Object.values(spec.paths).map((item) => item.patch).find(Boolean);
    operation.parameters = [{ in: "body", name: "body", required: true, schema: ref("Widget") }];
    return { ...spec, definitions };
  });
  writeJson(root, "enum/3/enum.json", { document: "enum", id: 3, name: "Kind 03", type: "string", closed: true, values: ["Off", "On"] });
  editJson(root, contractPath, (contract) => ({ ...contract, body: change(soundBody()) }));
}

const check = (change, extra = () => {}) => checkFixture("source-requirements", (root) => { withBody(root, change); extra(root); });
const messages = (failures) => failures.map((failure) => `${failure.code} ${failure.message}`);

describe("source-requirements check", () => {
  it("passes a contract that enforces every source requirement where it applies, and a fresh generation of it", () => {
    assert.deepEqual(messages(check()), []);
  });

  it("reports a required member dropped from an optional object", () => {
    const failures = check((body) => ({ ...body, required_wrappers: body.required_wrappers.filter((wrapper) => wrapper.path !== "settings.level") }));
    assert.deepEqual(messages(failures), ["source_requirement_missing power-bi/1: settings.level ()"]);
  });

  it("reports a subtype member dropped from its branch", () => {
    const failures = check((body) => ({ ...body, discriminators: [{ ...body.discriminators[0], branches: [{ value: "On", members: ["reference.id"], required: [] }] }] }));
    assert.deepEqual(messages(failures), ["source_requirement_missing power-bi/1: reference.id ()"]);
  });

  it("reports a concrete subtype's tag widened to its siblings, which also leaves its own member unrequired", () => {
    const failures = check((body) => ({ ...body, members: body.members.map((member) => (member.name === "reference.kind" ? { ...member, enum_ref: 3 } : member)) }));
    assert.deepEqual(codesOf(failures).sort(), ["source_requirement_missing", "source_subtype_widened"]);
  });

  it("counts an enum's deprecated values in a tag's domain, which still holds them", () => {
    const deprecated = (values, moved) => (root) => writeJson(root, "enum/3/enum.json", { document: "enum", id: 3, name: "Kind 03", type: "string", closed: true, values, deprecated_values: [{ value: moved, reason: "test" }] });
    const widened = (body) => ({ ...body, members: body.members.map((member) => (member.name === "reference.kind" ? { ...member, enum_ref: 3 } : member)) });
    const failures = check(widened, deprecated(["On"], "Off"));
    assert.deepEqual(codesOf(failures).sort(), ["source_requirement_missing", "source_subtype_widened"]);
    assert.match(messages(failures).find((line) => line.startsWith("source_subtype_widened")), /\["On","Off"\]/u);
    assert.deepEqual(messages(check(widened, (root) => writeJson(root, "enum/3/enum.json", { document: "enum", id: 3, name: "Kind 03", type: "string", closed: true, values: ["On"] }))), []);
  });

  it("reports a requirement of an object inside each array element", () => {
    const failures = check((body) => ({ ...body, required_wrappers: body.required_wrappers.filter((wrapper) => wrapper.path !== "links[].target.itemId") }));
    assert.deepEqual(messages(failures), ["source_requirement_missing power-bi/1: links[].target.itemId (links[])"]);
  });

  it("reports an optional child required by its parent's presence, and an always wrapper on an optional object", () => {
    const failures = check((body) => ({
      ...body,
      members: body.members.map((member) => (member.name === "links" ? { ...member, items: { ...member.items, members: member.items.members.map((entry) => (entry.name === "target.path" ? { ...entry, required: true } : entry)) } } : member)),
      required_wrappers: [...body.required_wrappers, { path: "settings.note", when: "parent_present" }, { path: "settings", when: "always" }],
    }));
    assert.deepEqual(messages(failures).sort(), [
      "source_requirement_exceeded power-bi/1: links[].target.path (required)",
      "source_requirement_exceeded power-bi/1: settings (required_wrappers always)",
      "source_requirement_exceeded power-bi/1: settings.note (required_wrappers parent_present)",
    ]);
  });

  it("reports a requirement on a credential input as one the contract cannot state, until an exception gives the reason", () => {
    const secret = (body) => ({
      ...body,
      members: body.members.map((member) => (member.name === "settings.level" ? { ...member, credential_input: { mode: "opaque_binding", max_decoded_bytes: 64 } } : member)),
      required_wrappers: body.required_wrappers.filter((wrapper) => wrapper.path !== "settings.level"),
    });
    assert.deepEqual(messages(check(secret)), ["source_requirement_unrepresentable power-bi/1: settings.level ()"]);
    const reviewed = { document: "source-requirement-exceptions", exceptions: [{ operation: "power-bi/1", path: "settings.level", code: "source_requirement_unrepresentable", reason: "test" }] };
    assert.deepEqual(messages(check(secret, (root) => writeJson(root, exceptionsFile, reviewed))), []);
  });

  it("leaves out a reviewed exception and reports one that no longer applies", () => {
    const drop = (body) => ({ ...body, required_wrappers: body.required_wrappers.filter((wrapper) => wrapper.path !== "settings.level") });
    const exception = (path) => ({ document: "source-requirement-exceptions", exceptions: [{ operation: "power-bi/1", path, code: "source_requirement_missing", reason: "test" }] });
    assert.deepEqual(messages(check(drop, (root) => writeJson(root, exceptionsFile, exception("settings.level")))), []);
    assert.deepEqual(codesOf(check(undefined, (root) => writeJson(root, exceptionsFile, exception("settings.level")))), ["source_requirement_exception_unused"]);
  });

  it("reports a member group the spec copy states and the contract drops, one the contract has that the spec copy does not state, and one with another choice", () => {
    const groups = [{ members: ["settings", "links"], choose: "exactly_one" }];
    const annotate = (root) => editJson(root, sourceSpec, (spec) => {
      Object.values(spec.paths).map((item) => item.patch).find(Boolean)["x-spotultra-member-groups"] = groups;
      return spec;
    });
    assert.deepEqual(codesOf(check(undefined, annotate)), ["source_member_group_mismatch"]);
    assert.deepEqual(codesOf(check((body) => ({ ...body, member_groups: groups }))), ["source_member_group_mismatch"]);
    assert.deepEqual(messages(check((body) => ({ ...body, member_groups: groups }), annotate)), []);
    assert.deepEqual(codesOf(check((body) => ({ ...body, member_groups: [{ ...groups[0], choose: "at_most_one" }] }), annotate)), ["source_member_group_mismatch", "source_member_group_mismatch"]);
  });

  it("enforces an obligation across discriminator branches only under its own parent", () => {
    const keys = loadConfig().source_requirements.keys;
    for (const parent of ["", "settings"]) {
      const member = (name) => [parent, name].filter(Boolean).join(".");
      const path = member("id");
      const obligation = { path, parent, boundary: {} };
      const source = { obligations: [obligation], domains: [], shapes: new Map() };
      const compare = (tag) => compareObligations(source, { body: {
        members: [text(path), text(tag, false, { enum_ref: 1 })],
        discriminators: [{ path: tag, branches: [{ value: "On", required: [path] }] }],
      } }, () => ({ values: ["On"], closed: true }), keys);
      assert.deepEqual(compare(member("kind")), []);
      assert.ok(compare("other.kind").some((problem) => problem.kind === keys.codes.missing && problem.path === path));
    }
  });

  it("finds the same drift in a generated contract as in a stored one", () => {
    const config = loadConfig();
    const keys = config.source_requirements.keys;
    const rules = loadGeneratorConfig().contract;
    const reader = schemaReader(definitions, config.sources.reference_key, /^#\/definitions\/(.+)$/, config.sources.discriminator_key, rules.swagger.discriminatorValue);
    const found = sourceObligations(reader, ref("Widget"), keys);
    const generated = generateContract({ definitions, operation: { operationId: "W", "x-spotultra-full-path": "/w", "x-spotultra-host": "h", parameters: [{ in: "body", name: "body", schema: ref("Widget") }], responses: { 200: {} } }, method: "patch", plane: "PowerBI", id: "1", executionIdentity: "either", rules });
    assert.deepEqual(compareObligations(found, generated, () => undefined, keys), []);
    const dropped = structuredClone(generated);
    dropped.body.required_wrappers = dropped.body.required_wrappers.filter((wrapper) => wrapper.path !== "settings.mode");
    const widened = structuredClone(generated);
    widened.body.members.find((member) => member.name === "reference.kind").enum.values = ["Off", "On"];
    assert.deepEqual(compareObligations(found, dropped, () => undefined, keys).map((problem) => `${problem.kind} ${problem.path}`), ["source_requirement_missing settings.mode"]);
    assert.deepEqual(compareObligations(found, widened, () => undefined, keys).map((problem) => `${problem.kind} ${problem.path}`), ["source_requirement_missing reference.id", "source_subtype_widened reference.kind"]);
  });
});
