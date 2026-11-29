import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";
import { markerProblems } from "../../shared/retirement/marker.mjs";
import { checkCorpus } from "../src/check-corpus.mjs";
import { loadConfig } from "../src/config.mjs";
import { contractMembers } from "../src/corpus/contract-members.mjs";
import { names } from "../src/corpus/operation-reference.mjs";
import { readCorpus } from "../src/corpus/read-corpus.mjs";
import { indexCheck } from "../src/checks/index-entries.mjs";
import { enumRegisterCheck } from "../src/checks/enum-register.mjs";
import { shapeOf } from "../src/checks/shape.mjs";
import { createFixtureCorpus, editJson, removeFixtureCorpus, sourceSpec } from "./support/fixture-corpus.mjs";

test("configured contract tokens preserve typed root-array and nested member resolution", () => {
  const keys = { ...loadConfig().operation.contract_keys, response: "answers", variants: "cases", root: "content", root_marker: "ROOT",
    members: "columns", items: "element", type: "kind", array: "list", name: "label", required: "needed",
    section_separator: "::", separator: "->", element: "[*]" };
  const reader = contractMembers(keys);
  const child = { label: "id", needed: true };
  const contract = { answers: { cases: [{ content: { kind: "list", element: { columns: [{ label: "data", columns: [child] }] } } }] } };
  for (const address of ["answers::ROOT[*]->data->id", "answers::[*]->data->id"]) {
    assert.deepEqual(reader.resolveMember(contract, address), [child]);
  }
  assert.deepEqual(reader.resolveMember(contract, "response:[].data.id"), []);
  assert.equal(reader.isRequired(child), true);
  contract.answers.cases[0].content.kind = "string";
  assert.deepEqual(reader.resolveMember(contract, "answers::ROOT[*]->data->id"), []);
});

test("shape descriptors keep their type, list, distinctness and nested object checks after renaming", () => {
  const types = { separator: "::", text: "str", operation: "op", pattern: "matches", integer: "int", scalar: "atom", list: "many", distinct: "unique" };
  const settings = { patterns: { lower: "^[a-z]+$" }, shapes: {
    root: { required: { id: "matches::lower", label: "str", count: "int", op: "op", rows: "many::row", tags: "unique::atom" } },
    row: { required: { title: "str" } },
  } };
  const inspect = (value) => shapeOf(value, "root", "", settings, types);
  const valid = { id: "abc", label: "", count: 0, op: "fabric/1", rows: [{ title: "x" }], tags: [true, 2] };
  assert.deepEqual(inspect(valid), []);
  assert.deepEqual(inspect({ ...valid, id: "!", label: 2, count: 1.2, op: null, rows: [{}], tags: [false, false, {}] }), [
    "id does not have the form lower", "label is not text", "count is not an integer", "op is not text",
    "rows[0] lacks the key title", "tags[2] is not a single value", "tags[1] repeats tags[0]",
  ]);
});

test("reference boundaries match a complete operation ID and honor changes to each side", () => {
  const boundary = loadConfig().operation_reference;
  for (const text of ["(p/1)", "p/1,"]) assert.equal(names(text, "p/1", boundary), true);
  for (const text of ["/p/1", "-p/1", "ap/1", "p/10"]) assert.equal(names(text, "p/1", boundary), false);
  assert.equal(names("xp/1z", "p/1", { before: "(?<=x)", after: "(?=z)" }), true);
  assert.equal(names("[p/1]", "p/1", { before: "(?<=x)", after: "(?=z)" }), false);
});

test("the index and enum register read renamed fields and identify a missing configured source", (t) => {
  const root = createFixtureCorpus();
  t.after(() => removeFixtureCorpus(root));
  const config = loadConfig();
  config.root.index_keys = { ids: "entries", count: "total", source: "spec" };
  editJson(root, config.root.index, ({ ids, count }) => {
    for (const plane of Object.values(ids)) for (const entry of Object.values(plane)) { entry.spec = entry.path; delete entry.path; }
    delete ids.fabric["1"].spec;
    return { entries: ids, total: count };
  });
  config.enum.definition_keys.name = "title";
  const corpus = readCorpus(root, config);
  assert.deepEqual(indexCheck.run(corpus).map(({ message }) => message), ["fabric/1 has no spec"]);
  const invalid = enumRegisterCheck.run(corpus).filter(({ code }) => code === "enum_register_source_invalid");
  assert.ok(invalid.length > 0 && invalid.every(({ message }) => message.endsWith(" title is absent")));
  editJson(root, config.root.index, (index) => ({ total: index.total }));
  assert.deepEqual(indexCheck.run(readCorpus(root, config)).map(({ message }) => message), ["entries is not an object"]);
});

test("retirement message substitution preserves domain codes, field paths and ordering", () => {
  const rules = loadConfig().retirement;
  rules.messages.retired_key_unknown = "unrecognized field";
  rules.messages.retired_removed_on_invalid = "date rejected: {value}";
  rules.messages.retired_replacement_conflict = "{replacedBy} conflicts with {noReplacement}";
  const marker = { extra: 1, removed_on: 17, evidence: "reported", replaced_by: [], no_replacement: {} };
  assert.deepEqual(markerProblems(marker, { rules }), [
    { code: "retired_key_unknown", field: "extra", message: "unrecognized field" },
    { code: "retired_removed_on_invalid", field: "removed_on", message: "date rejected: 17" },
    { code: "retired_replacement_conflict", field: "", message: "replaced_by conflicts with no_replacement" },
  ]);
});

test("fresh generator and published contract fields stay independent when retired checker settings conflict", (t) => {
  const root = createFixtureCorpus();
  t.after(() => removeFixtureCorpus(root));
  const scratch = mkdtempSync(path.join(os.tmpdir(), "checker-config-"));
  t.after(() => rmSync(scratch, { recursive: true, force: true }));
  const raw = JSON.parse(readFileSync(new URL("../config.json", import.meta.url), "utf8"));
  raw.retirement_config = fileURLToPath(new URL("../../shared/retirement/config.json", import.meta.url));
  Object.assign(raw.operation.contract_keys, { body: "payload", members: "columns", name: "field", required: "needed", path: "at" });
  for (const settings of [raw.contract_controls, raw.source_requirements]) {
    Object.assign(settings.keys, { body: "stale", members: "old", required: "obsolete" });
  }
  const file = path.join(scratch, "config.json");
  writeFileSync(file, JSON.stringify(raw));
  const config = loadConfig(file);
  const contractFile = "power-bi/1/operation-contract/operation-contract.json";
  editJson(root, sourceSpec, (spec) => {
    const operation = Object.values(spec.paths).find((entry) => entry.patch).patch;
    operation.parameters = [{ in: "body", name: "body", schema: { type: "object", required: ["id"], properties: { id: { type: "string" } } } }];
    return spec;
  });
  const store = (needed, wrappers) => editJson(root, contractFile, ({ body, ...contract }) => ({
    ...contract, payload: { root: { type: "object" }, columns: [{ field: "id", type: "string", needed }], required_wrappers: wrappers },
  }));
  const inspect = () => checkCorpus(root, config).detail.filter(({ check }) => ["source-requirements", "contract-controls"].includes(check));
  store(true, []);
  assert.deepEqual(inspect(), []);
  store(false, [{ at: "missing", when: "parent_present" }]);
  const problems = inspect();
  assert.ok(problems.some(({ file, code, message }) => file === contractFile && code === "source_requirement_missing" && message.includes("id")));
  assert.ok(problems.some(({ file, code, message }) => file === contractFile && code === "contract_control_unresolved" && message.includes("missing")));
  assert.ok(problems.every(({ file }) => file === contractFile));
});
