import assert from "node:assert/strict";
import { test } from "node:test";
import { generateContract } from "../lib/contract/generate.mjs";
import { resolveEnum } from "../lib/corpus/enums.mjs";
import { config } from "./support/fixture.mjs";

const ref = (name) => ({ $ref: `#/definitions/${name}` });
const definitions = {
  "c.Reference": { type: "object", required: ["referenceType"], discriminator: "referenceType", properties: { referenceType: ref("c.ReferenceType") } },
  "c.ReferenceType": { type: "string", enum: ["ById", "ByVariable"] },
  "c.ById": { type: "object", "x-ms-discriminator-value": "ById", allOf: [ref("c.Reference")], required: ["itemId", "workspaceId"], properties: { itemId: { type: "string", format: "uuid" }, workspaceId: { type: "string", format: "uuid" } } },
  "c.ByVariable": { type: "object", "x-ms-discriminator-value": "ByVariable", allOf: [ref("c.Reference")], required: ["variableReference"], properties: { variableReference: { type: "string" } } },
  "c.Scale": { type: "object", required: ["enabled", "minimum"], properties: { enabled: { type: "boolean" }, minimum: { type: "integer" }, note: { type: "string" } } },
  "c.Target": { type: "object", properties: { lake: ref("c.Lake"), store: ref("c.Store") } },
  "c.Lake": { type: "object", required: ["itemId"], properties: { itemId: { type: "string" }, path: { type: "string" } } },
  "c.Store": { type: "object", required: ["location"], properties: { location: { type: "string" } } },
  "c.Shortcut": { type: "object", required: ["name", "target"], properties: { name: { type: "string" }, target: ref("c.Target") } },
  "c.Compute": { type: "object", required: ["kind"], discriminator: "kind", properties: { kind: { type: "string", enum: ["Small", "Large"] } } },
  "c.Small": { type: "object", "x-ms-discriminator-value": "Small", allOf: [ref("c.Compute")], required: ["settings"], properties: { settings: ref("c.Settings"), extra: ref("c.Lake") } },
  "c.Large": { type: "object", "x-ms-discriminator-value": "Large", allOf: [ref("c.Compute")], properties: { extra: { type: "object", properties: { itemId: { type: "string" } } } } },
  "c.Blob": { type: "object", required: ["value"], properties: { value: { type: "string", "x-spotultra-credential-input": { mode: "sql_token", max_decoded_bytes: 4096, sql_token: { encoding: "token" } } } } },
  "c.Settings": { type: "object", required: ["size"], properties: { size: { type: "integer" }, label: { type: "string" } } },
  "c.Request": {
    type: "object",
    required: ["name"],
    properties: {
      name: { type: "string" },
      concrete: ref("c.ById"),
      either: ref("c.Reference"),
      scale: ref("c.Scale"),
      shortcuts: { type: "array", items: ref("c.Shortcut") },
      selected: { type: "array", items: ref("c.ById") },
      compute: ref("c.Compute"),
      blob: ref("c.Blob"),
    },
  },
};

const contract = generateContract({
  definitions,
  operation: { operationId: "C_Op", "x-spotultra-full-path": "/v1/c", "x-spotultra-host": "api.fabric.microsoft.com", parameters: [{ in: "body", name: "body", required: true, schema: ref("c.Request") }], responses: { 200: {} } },
  method: "post",
  plane: "Fabric",
  id: "1",
  executionIdentity: "either",
  rules: config.contract,
});
const body = contract.body;
const member = (name) => body.members.find((entry) => entry.name === name);
const switcher = (path) => body.discriminators.find((entry) => entry.path === path);
const wrapper = (path) => body.required_wrappers.find((entry) => entry.path === path);

test("a concrete subtype at its use site admits only its own tag and requires its own members in that branch", () => {
  assert.deepEqual(switcher("concrete.referenceType").branches, [{ value: "ById", members: ["concrete.itemId", "concrete.workspaceId"], required: ["concrete.itemId", "concrete.workspaceId"] }]);
  assert.deepEqual(member("concrete.referenceType").enum, { values: ["ById"], closed: true, type: "string", restricted: true });
  assert.equal(member("concrete.variableReference"), undefined);
  assert.equal(wrapper("concrete.itemId"), undefined);
  assert.equal(wrapper("concrete.referenceType"), undefined);
});

test("a polymorphic base keeps every subtype and requires only the selected branch's members", () => {
  assert.deepEqual(switcher("either.referenceType").branches, [
    { value: "ById", members: ["either.itemId", "either.workspaceId"], required: ["either.itemId", "either.workspaceId"] },
    { value: "ByVariable", members: ["either.variableReference"], required: ["either.variableReference"] },
  ]);
  assert.equal(member("either.referenceType").enum.restricted, undefined);
});

test("a scalar required inside an optional object is required once the object is present, and stays optional otherwise", () => {
  assert.equal(member("scale.enabled").required, false);
  assert.deepEqual([wrapper("scale.enabled"), wrapper("scale.minimum"), wrapper("scale.note")], [{ path: "scale.enabled", when: "parent_present" }, { path: "scale.minimum", when: "parent_present" }, undefined]);
});

test("each array element carries its own obligations, down to an optional object inside it", () => {
  const items = member("shortcuts").items.members;
  assert.deepEqual(items.filter((entry) => entry.required).map((entry) => entry.name), ["name"]);
  assert.deepEqual(wrapper("shortcuts[].target"), { path: "shortcuts[].target", when: "parent_present" });
  assert.deepEqual(wrapper("shortcuts[].target.lake.itemId"), { path: "shortcuts[].target.lake.itemId", when: "parent_present" });
  assert.equal(wrapper("shortcuts[].target.lake.path"), undefined);
  assert.deepEqual(switcher("selected[].referenceType").branches, [{ value: "ById", members: ["selected[].itemId", "selected[].workspaceId"], required: ["selected[].itemId", "selected[].workspaceId"] }]);
  assert.deepEqual(member("selected").items.members.find((entry) => entry.name === "referenceType").enum.values, ["ById"]);
});

test("a branch requires a required object's required leaves but not its optional ones, and an optional object's only once it is present", () => {
  const small = switcher("compute.kind").branches.find((branch) => branch.value === "Small");
  assert.deepEqual(small.required, ["compute.settings.size"]);
  assert.ok(small.members.includes("compute.settings.label"));
  assert.equal(wrapper("compute.extra.itemId"), undefined);
});

test("a restricted tag leaves the shared enum it was given and takes one with exactly its values", () => {
  const store = { enums: new Map([
    [1, { definition: { id: 1, type: "string", closed: true, values: ["ById", "ByVariable"] }, mapping: { usage: [{}] } }],
    [2, { definition: { id: 2, type: "string", closed: true, values: ["ById"] }, mapping: { usage: [{}] } }],
  ]), config: config.enums };
  assert.deepEqual(resolveEnum(store, { values: ["ById"], closed: true, type: "string", restricted: true }, "referenceType", 1), { id: 2, action: "matched" });
  assert.deepEqual(resolveEnum(store, { values: ["ById"], closed: true, type: "string" }, "referenceType", 1), { id: 1, action: "matched" });
  assert.deepEqual(resolveEnum(store, { values: ["ById"], closed: true, type: "string", restricted: true }, "referenceType", 2), { id: 2, action: "matched" });
});

test("two members that need the same new enum in one run share the enum allocated for the first", () => {
  const store = { enums: new Map([[1, { definition: { id: 1, type: "string", closed: true, values: ["A"] }, mapping: { usage: [] } }]]), config: config.enums };
  const first = resolveEnum(store, { values: ["ById"], closed: false, type: "string" }, "referenceType");
  assert.deepEqual(first, { id: 2, action: "allocated" });
  assert.deepEqual(resolveEnum(store, { values: ["ById"], closed: false, type: "string" }, "creatorItem.referenceType"), { id: 2, action: "matched" });
  assert.deepEqual(resolveEnum(store, { values: ["A"], closed: true, type: "string" }, "kind"), { id: 3, action: "allocated" });
});

test("a credential input required inside an optional object gets no required wrapper, which the MCP refuses on a credential path", () => {
  assert.ok(member("blob.value").credential_input);
  assert.equal(wrapper("blob.value"), undefined);
});

test("an operation's member groups are carried into its body as the spec copy states them", () => {
  const groups = [{ members: ["concrete", "either"], choose: "exactly_one" }, { members: ["blob", "either"], choose: "at_most_one" }];
  const grouped = generateContract({
    definitions,
    operation: { operationId: "C_Op", "x-spotultra-full-path": "/v1/c", "x-spotultra-host": "api.fabric.microsoft.com", "x-spotultra-member-groups": groups, parameters: [{ in: "body", name: "body", required: true, schema: ref("c.Request") }], responses: { 200: {} } },
    method: "post",
    plane: "Fabric",
    id: "1",
    executionIdentity: "either",
    rules: config.contract,
  });
  assert.deepEqual(grouped.body.member_groups, groups);
  assert.equal(body.member_groups, undefined);
});
