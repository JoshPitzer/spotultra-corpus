import assert from "node:assert/strict";
import { test } from "node:test";
import { saveEnums } from "../lib/corpus/enum-files.mjs";
import { learnDefinitions, resolveEnum } from "../lib/corpus/enums.mjs";
import { setUsage, usageOf } from "../lib/corpus/enum-usage.mjs";
import { config } from "./support/fixture.mjs";

function store() {
  return {
    enums: new Map([
      [1, { definition: { document: "enum", id: 1, name: "State 01", type: "string", closed: false, values: ["Active", "Inactive"] }, mapping: { document: "enum-mapping", id: 1, usage: [{ plane_id: "fabric/2", member: "response:state" }] }, changed: false }],
      [2, { definition: { document: "enum", id: 2, name: "Type 02", type: "string", closed: false, values: ["A", "B"] }, mapping: { document: "enum-mapping", id: 2, usage: [{ plane_id: "fabric/1", member: "response:type" }] }, changed: false }],
    ]),
    config: config.enums,
    directory: "/enum",
    files: config.corpus.enumFiles,
    register: "/enum/index-enum.md",
  };
}

function registerSink(existing) {
  const written = new Map();
  return { written, read: (file) => (file === "/enum/index-enum.md" ? existing : null), text: (file, text) => written.set(file, text), json: (file, value) => written.set(file, value) };
}

test("matches an enum by its values, extends one by its definition and allocates a new one", () => {
  const enums = store();
  learnDefinitions(enums, [{ definition: "common.ItemType", id: 2 }]);
  assert.deepEqual(resolveEnum(enums, { type: "string", closed: false, values: ["Inactive", "Active"] }, "state"), { id: 1, action: "matched" });
  assert.deepEqual(resolveEnum(enums, { type: "string", closed: false, values: ["A", "B", "C"], definition: "common.ItemType" }, "type"), { id: 2, action: "extended", added: ["C"] });
  assert.deepEqual(enums.enums.get(2).definition.values, ["A", "B", "C"]);
  const allocated = resolveEnum(enums, { type: "string", closed: true, values: ["Z", "Y"] }, "body.sourceItemKind");
  assert.deepEqual(allocated, { id: 3, action: "allocated" });
  assert.equal(enums.enums.get(3).definition.name, "Source Item Kind 3");
  assert.deepEqual(enums.enums.get(3).definition.values, ["Y", "Z"]);
});

test("keeps an existing reference whose enum does not fit instead of moving it", () => {
  const enums = store();
  assert.deepEqual(resolveEnum(enums, { type: "string", closed: true, values: ["X"] }, "state", 1), { id: 1, action: "matched" });
  assert.equal(enums.enums.get(1).changed, false);
});

test("lists every enum use of an operation once and places it in plane and id order", () => {
  const contract = { response: { variants: [{ members: [{ name: "value", type: "array", items: { type: "object", members: [{ name: "state", enum_ref: 1 }] } }] }, { members: [{ name: "value", type: "array", items: { type: "object", members: [{ name: "state", enum_ref: 1 }] } }] }] } };
  const usages = usageOf(contract, config.contract.parameterSections);
  assert.deepEqual(usages, [{ id: 1, member: "response:value[].state" }]);
  const enums = store();
  setUsage(enums, "fabric/1", usages, ["fabric", "onelake", "power-bi"]);
  assert.deepEqual(enums.enums.get(1).mapping.usage.map((usage) => usage.plane_id), ["fabric/1", "fabric/2"]);
  setUsage(enums, "fabric/1", [], ["fabric", "onelake", "power-bi"]);
  assert.deepEqual(enums.enums.get(1).mapping.usage.map((usage) => usage.plane_id), ["fabric/2"]);
  assert.deepEqual(enums.enums.get(2).mapping.usage, []);
});

test("lists the enum uses inside an array root's elements", () => {
  const contract = { response: { variants: [{ root: { type: "array", items: { type: "object", members: [{ name: "type", enum_ref: 2 }, { name: "identity.state", enum_ref: 1 }] } } }, { root: { type: "array", items: { type: "string", enum_ref: 1 } } }] } };
  assert.deepEqual(usageOf(contract, config.contract.parameterSections), [{ id: 2, member: "response:[].type" }, { id: 1, member: "response:[].identity.state" }, { id: 1, member: "response:[]" }]);
  const plain = { response: { variants: [{ root: { type: "object" }, members: [{ name: "state", enum_ref: 1 }] }] } };
  assert.deepEqual(usageOf(plain, config.contract.parameterSections), [{ id: 1, member: "response:state" }]);
});

test("rewrites the register table and keeps the text before and after it", () => {
  const enums = store();
  enums.enums.get(2).changed = true;
  const rows = "| id | Name | Type | Closed | Values | plane/ids | Members | Status |\n| --- | --- | --- | --- | --- | --- | --- | --- |\n| 1 | stale |\n";
  const sink = registerSink(`# The enum register\n\nIntro.\n\n${rows}\n## Notes\n\nKept.\n`);
  saveEnums(enums, sink);
  assert.equal(sink.written.get("/enum/index-enum.md"), "# The enum register\n\nIntro.\n\n| id | Name | Type | Closed | Values | plane/ids | Members | Status |\n| --- | --- | --- | --- | --- | --- | --- | --- |\n| 1 | State 01 | string | false | 2 | 1 | 1 | active |\n| 2 | Type 02 | string | false | 2 | 1 | 1 | active |\n\n## Notes\n\nKept.\n");
  assert.deepEqual([...sink.written.keys()], ["/enum/2/enum.json", "/enum/2/mapping.json", "/enum/index-enum.md"]);
});

test("writes a register with its heading when there is none", () => {
  const enums = store();
  enums.enums.get(1).mapping.usage = [];
  const sink = registerSink(null);
  saveEnums(enums, sink);
  assert.match(sink.written.get("/enum/index-enum.md"), /^# The enum register\n\n\| id \|[^\n]*\n[^\n]*\n\| 1 \| State 01 \| string \| false \| 2 \| 0 \| 0 \| retired \|\n\| 2 /);
});

test("reports configured enum outcomes for each decision", () => {
  const enums = store();
  enums.config = { ...enums.config, outcomes: { matched: "reuse", extended: "append", allocated: "create" } };
  const sample = { type: "string", closed: false, values: ["A", "B"] };
  assert.equal(resolveEnum(enums, sample, "kind").action, "reuse");
  assert.equal(resolveEnum(enums, { ...sample, values: ["A", "B", "C"] }, "kind", 2).action, "append");
  assert.equal(resolveEnum(enums, { ...sample, closed: true }, "kind").action, "create");
});

function withDeprecated(enums, closed = false) {
  const entry = enums.enums.get(2);
  entry.definition = { ...entry.definition, closed, values: ["A", "B"], deprecated_values: [{ value: "Group", reason: "Microsoft says this type will be deprecated.", replacement: "B" }] };
  return entry;
}

test("counts a deprecated value as known, so a spec that still lists it matches and changes nothing", () => {
  const enums = store();
  const entry = withDeprecated(enums);
  const before = structuredClone(entry.definition);
  const spec = { type: "string", closed: false, values: ["A", "B", "Group"] };
  assert.deepEqual(resolveEnum(enums, spec, "type", 2), { id: 2, action: "matched" });
  assert.deepEqual(resolveEnum(enums, spec, "type"), { id: 2, action: "matched" });
  assert.deepEqual(resolveEnum(enums, { ...spec, restricted: true }, "type", 2), { id: 2, action: "matched" });
  learnDefinitions(enums, [{ definition: "common.WorkspaceType", id: 2 }]);
  assert.deepEqual(resolveEnum(enums, { ...spec, values: ["Group", "B", "A"], definition: "common.WorkspaceType" }, "type"), { id: 2, action: "matched" });
  assert.deepEqual(entry.definition, before);
  assert.equal(entry.changed, false);
  assert.equal(enums.enums.size, 2);
  const sink = registerSink(null);
  saveEnums(enums, sink);
  assert.deepEqual([...sink.written.keys()], ["/enum/index-enum.md"]);
});

test("adds a new value to an enum with deprecated values and keeps them out of values", () => {
  const enums = store();
  const entry = withDeprecated(enums);
  assert.deepEqual(resolveEnum(enums, { type: "string", closed: false, values: ["A", "B", "C", "Group"] }, "type", 2), { id: 2, action: "extended", added: ["C"] });
  assert.deepEqual(entry.definition.values, ["A", "B", "C"]);
  assert.deepEqual(entry.definition.deprecated_values, [{ value: "Group", reason: "Microsoft says this type will be deprecated.", replacement: "B" }]);
  assert.deepEqual(Object.keys(entry.definition), ["document", "id", "name", "type", "closed", "values", "deprecated_values"]);
  const sink = registerSink(null);
  saveEnums(enums, sink);
  assert.deepEqual(sink.written.get("/enum/2/enum.json"), entry.definition);
  assert.match(sink.written.get("/enum/index-enum.md"), /\n\| 2 \| Type 02 \| string \| false \| 3 \| 1 \| 1 \| active \|\n/);
  assert.deepEqual(resolveEnum(enums, { type: "string", closed: false, values: ["A", "B", "C", "Group"] }, "type", 2), { id: 2, action: "matched" });
});

test("does not match an enum with deprecated values to a spec that lists other values", () => {
  const enums = store();
  withDeprecated(enums, true);
  assert.deepEqual(resolveEnum(enums, { type: "string", closed: true, values: ["A", "B", "Other"] }, "type"), { id: 3, action: "allocated" });
  assert.deepEqual(enums.enums.get(3).definition.values, ["A", "B", "Other"]);
  assert.equal(Object.hasOwn(enums.enums.get(3).definition, "deprecated_values"), false);
});
