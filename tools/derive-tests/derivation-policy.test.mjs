import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { test } from "node:test";
import { fixture, run, undocumented } from "./support/fixture.mjs";
import { generatorFixture } from "./support/generator.mjs";

function policyFixture(t, change = () => {}) {
  const tool = generatorFixture(t);
  const config = JSON.parse(readFileSync(tool.configFile, "utf8"));
  change(config, tool.file);
  writeFileSync(tool.configFile, JSON.stringify(config));
  return {
    ...tool,
    module: (name) => import(pathToFileURL(tool.file("derive-value-sources", name + ".mjs"))),
  };
}

const read = (p) => JSON.parse(readFileSync(p, "utf8"));

test("ruling evidence and reason have independent minima and explicit-gap reports cap examples only", async (t) => {
  const corpus = fixture();
  t.after(corpus.remove);
  for (const custom of [false, true]) {
    const tool = policyFixture(t, (policy) => {
      if (custom) {
        policy.minimum_ruling_reason_length = 5;
        policy.handover_evidence_minimum = 7;
        policy.explicit_gap_examples = 1;
      }
    });
    const { loadRulings } = await tool.module("rulings");
    const file = corpus.file("tools/rulings/value-source-rulings.json");
    const rulings = read(file);
    for (const field of ["evidence", "reason"]) {
      const minimum = custom ? (field === "evidence" ? 7 : 5) : 20;
      for (const delta of [-1, 0, 1]) {
        const row = { id: "H", reason: "x".repeat(21), evidence: "x".repeat(21), [field]: "x".repeat(minimum + delta) };
        writeFileSync(file, JSON.stringify({ ...rulings, handover_contexts: [row] }));
        if (delta < 0) assert.throws(() => loadRulings(file, []), field === "evidence" ? /handover_context_evidence_missing/ : /ruling_reason_missing/);
        else assert.equal(loadRulings(file, []).handover_contexts[0].id, "H");
      }
    }
    const { summarize } = await tool.module("summary");
    const records = Array.from({ length: 4 }, (_, i) => ({ member: "body:input" + i, kind: "gap", gap: "external:sample", basis: "ruling:G", reason: "fixture" }));
    const summary = summarize(new Map([["fabric/1", { members: records }]]), {});
    const [group] = Object.values(summary.explicit_gaps);
    assert.equal(group.inputs, 4);
    assert.deepEqual(group.examples, records.slice(0, custom ? 1 : 3).map((r) => "fabric/1 " + r.member));
  }
});

test("schema traversal and input depth boundaries are independent of meaning recognition", async (t) => {
  for (const custom of [false, true]) {
    const tool = policyFixture(t, (p) => {
      if (custom) {
        p.traversal.reference_hops = 3;
        p.traversal.item_member_depth = 2;
        p.forms.minimum_meanings = 3;
        p.prose.numeric_meaning = "([A-Z][a-z]+):([0-9]+)";
      }
    });
    const hops = custom ? 3 : 32;
    const { completePersons } = await tool.module("forms");
    const input = { member: "body:start", section: "body", name: "start", leaf: "start", descriptor: { type: "string" } };
    for (const depth of [hops - 1, hops, hops + 1, Infinity]) {
      const definitions = {};
      for (let i = 0; i < Math.min(depth, hops + 1); i++) definitions["Ref" + i] = { $ref: "#/definitions/Ref" + (i + 1) };
      if (depth === Infinity) definitions["Ref" + hops] = { $ref: "#/definitions/Ref0" };
      else definitions["Ref" + (depth - 1)] = { properties: { start: { description: "The hh:mm format." } } };
      const member = { kind: "person", member: input.member };
      completePersons({ definitions, operation: { parameters: [{ in: "body", schema: { $ref: "#/definitions/Ref0" } }] } }, [input], [member]);
      assert.equal(member.form?.named, depth <= hops ? "time-of-day-hh:mm" : undefined);
    }
    const { contractInputProblems } = await tool.module("contract-inputs");
    for (const depth of [1, 2, 3]) {
      let items = { type: "object", members: [{ name: "leaf", type: "string" }] };
      for (let i = 1; i < depth; i++) items = { type: "array", items };
      const problems = contractInputProblems({ body: { members: [{ name: "arr", type: "array", items }] } });
      assert.deepEqual(problems.map((p) => [p.code, p.detail.problem]), depth > (custom ? 2 : 1) ? [["contract_member_shape_unreadable", "items_members_not_enumerable"]] : []);
    }
    const threshold = custom ? 3 : 2;
    for (const n of [1, 2, 3]) {
      const words = ["Red", "Blue", "Gold"].slice(0, n).map((word, index) => custom ? word + ":" + index : word + " (" + index + ")");
      const member = { kind: "person", member: "query_parameters:colour" };
      const value = { name: "colour", section: "query_parameters", member: member.member, leaf: "colour", descriptor: { type: "integer" } };
      completePersons({ operation: { parameters: [{ name: "colour", in: "query", description: words.join("; ") }] } }, [value], [member]);
      assert.equal(member.kind, n >= threshold ? "fixed_values" : "person");
    }
  }
});

test("command names and their argument errors follow the configured interface", (t) => {
  const corpus = fixture();
  t.after(corpus.remove);
  const tool = policyFixture(t, (p) => {
    p.cli.flags = { mode: "--action", corpus: "--root", rulings: "--decisions", out: "--write", sources: "--specs" };
    p.cli.modes = { check: "compare", build: "make", report: "count", dump: "export", digests: "hashes" };
  });
  const invoke = (args) => spawnSync(process.execPath, [tool.script, ...args], { encoding: "utf8" });
  const base = ["--root", corpus.root, "--decisions", corpus.file("tools/rulings/value-source-rulings.json"), "--specs", corpus.file("tools/sources/authoring")];
  for (const [mode, extra] of [["make", []], ["compare", []], ["count", []], ["export", ["--write", tool.file("dump.json")]]]) {
    const out = invoke(["--action", mode, ...base, ...extra]);
    assert.equal(out.status, 0, out.stderr + out.stdout);
    assert.equal(JSON.parse(out.stdout).failures, 0);
  }
  for (const [args, reason] of [
    [["--mode", "build"], 'argument_unknown: "--mode"'],
    [["--action", "build"], 'mode_invalid: "build"'],
    [["--action"], 'argument_missing_value: "--action"'],
    [["--action", "make", "--action", "make"], 'argument_repeated: "--action"'],
    [["--action", "export"], "dump_requires_out"],
    [["--action", "make", "--write", "x"], 'argument_not_for_mode: {"flag":"--write","mode":"make"}'],
    [["--action", "export", ...base, "--write", corpus.file("index.json")], "out_inside_corpus"],
  ]) {
    const result = invoke(args);
    assert.equal(result.status, 2);
    assert.equal(result.stdout, "");
    assert.ok(result.stderr.includes(reason), result.stderr);
  }
});

function buildAndRead(tool, corpus) {
  for (const mode of ["build", "check"]) {
    const result = run(tool.script, corpus.root, mode);
    assert.equal(result.status, 0, result.stderr + result.stdout);
    assert.equal(result.json.failures, 0);
  }
  return (id) => read(corpus.derived(id));
}

test("configured identity selection, narrowing and addresses agree in the supplier, consumer and checker", async (t) => {
  const tool = policyFixture(t, (p, file) => {
    Object.assign(p.identity, { canonical_member: "key", display_order: ["caption", "name"], named_identity_order: ["caption", "name"], narrowing_fields: ["size"], name_pattern: "Id$|Key$" });
    const updaterFile = file("update-operations/config.json");
    const updater = read(updaterFile);
    updater.contract.parameterSections.find(([location]) => location === "query")[1] = "queries";
    updater.contract.topKeys = updater.contract.topKeys.map((key) => key === "query_parameters" ? "queries" : key);
    writeFileSync(updaterFile, JSON.stringify(updater));
    p.addresses.response_prefix = "result:";
    p.addresses.array_marker = "[*]";
    p.addresses.member_separator = "::";
    p.attribution.basis.path_collection_list = "rule:selected-list";
    const schemaFile = file("derive-value-sources.manifest.json");
    const schema = read(schemaFile);
    schema.patterns.request_member = schema.patterns.request_member.replace("query_parameters", "queries");
    schema.patterns.response_member = "^result:.+$";
    schema.patterns.returned = "^(result|header):.+$";
    writeFileSync(schemaFile, JSON.stringify(schema));
    const swaggerFile = file("shared/swagger/config.json");
    writeFileSync(swaggerFile, JSON.stringify({ ...read(swaggerFile), uuidFormat: "key-format" }));
  });
  const corpus = fixture({ change(parts) {
    for (const id of [1, 3]) {
      const records = parts.contracts[id].response.variants[0].members[0].items.members;
      records.find((m) => m.name === "id").name = "key";
      records.push({ name: "caption", type: "string" });
    }
    const list = parts.contracts[1];
    list.queries = { members: [{ name: "size", type: "string" }] };
    parts.spec.paths["/v1/workspaces/{workspaceId}/widgets"].get.parameters.push({ in: "query", name: "size", type: "string" });
  } });
  t.after(corpus.remove);
  const { identityMemberFor, nameMemberFor } = await tool.module("identity-sources");
  const available = { members: ["name", "displayName", "caption", "key"].map((name) => ({ name, type: "string" })) };
  assert.equal(identityMemberFor(available, "folderName"), "caption");
  assert.equal(identityMemberFor(available, "folderId"), "key");
  assert.equal(nameMemberFor(available), "caption");
  const { classify } = await tool.module("classification");
  const { buildIndexes } = await tool.module("indexes");
  const { loadCorpus } = await tool.module("corpus");
  const state = loadCorpus(corpus.root);
  const context = { corpus: state, indexes: buildIndexes(state), op: state.live.get("fabric/4"), rulings: {}, inputs: [] };
  for (const [leaf, format, expected] of [["tag", "key-format", "gap"], ["tag", "uuid", "person"], ["tagKey", undefined, "gap"]]) {
    const input = { member: "body:" + leaf, leaf, name: leaf, section: "body", descriptor: { type: "string", format } };
    assert.equal(classify(context, input).kind, expected);
  }
  const get = buildAndRead(tool, corpus);
  const filter = get("1").members.find((row) => row.member === "queries:size");
  assert.equal(filter.kind, "fixed_values");
  assert.deepEqual(filter.source, { enum_ref: 1 });
  assert.equal(filter.basis, "rule:list-filter-enum(result:value[*]::size)");
  const list = get("1").lists[0];
  const record = get("2").members.find((r) => r.member === "path_parameters:widgetId");
  assert.equal(record.basis, "rule:selected-list");
  assert.equal(record.source.identity, "result:value[*]::key");
  assert.equal(record.source.name, "result:value[*]::caption");
  assert.deepEqual(record.source.select_by, [{ member: "result:value[*]::size", enum_ref: 1, filter: "queries:size" }]);
  assert.deepEqual(list.show, ["result:value[*]::caption"]);
  assert.deepEqual(list.conditions.filter((c) => c.member === record.source.identity).map((c) => [c.resource.operation, c.resource.records]), [["fabric/1", list.records]]);
  assert.equal(record.source.records, list.records);
  assert.equal(record.source.match_on.includes(record.source.name), true);
});

test("reconciliation, scope, method selection and success bounds use their maintained policies", async (t) => {
  const tool = policyFixture(t, (p, file) => {
    const configFile = file("job-tracking/config.json");
    const tracking = read(configFile);
    tracking.lifecycle.kind = "follow_result";
    tracking.target.header = "Item-Route";
    tracking.addresses.scope = "route";
    tracking.addresses.separator = "=";
    writeFileSync(configFile, JSON.stringify(tracking));
    Object.assign(p.operations, { admin_pattern: "/staff(/|$)", list_method: "LIST", content_read_method: "SCAN", producer_method: "CREATE" });
  });
  const { successVariants, segmentsOf, collectionKey } = await tool.module("contract");
  const { scopeOf } = await tool.module("identity-sources");
  const { buildIndexes } = await tool.module("indexes");
  const { readsOf, completeHandoverContexts } = await tool.module("handovers");
  const { getPlacesOf } = await tool.module("content");
  const corpus = fixture();
  t.after(corpus.remove);
  const { loadCorpus } = await tool.module("corpus");
  const state = loadCorpus(corpus.root);
  assert.deepEqual(successVariants({ response: { variants: [199, 200, 299, 300].map((status) => ({ status })) } }).map((x) => x.status), [200, 299]);
  for (const address of ["/staff/things/{id}", "/staff/things({id})"]) {
    assert.equal(scopeOf({ path: address }), "tenant");
    assert.deepEqual(segmentsOf(address), ["staff", "things", "{id}"]);
  }
  assert.equal(scopeOf({ path: "/admin/things" }), "caller");
  const op = (id) => state.operations.get("fabric/" + id);
  op(1).contract.method = "LIST";
  op(4).contract.method = "CREATE";
  const route = { plane: "Fabric", spotultra_id: "2", target: { header: "Item-Route" },
    bindings: [{ from: "route=originId", to: "route=workspaceId" }] };
  op(4).contract.response.variants.push({ status: 202, lifecycle: { kind: "follow_result", read: route } });
  assert.deepEqual(readsOf(op(4).contract), [route]);
  const key = collectionKey(op(1).contract.host, segmentsOf(op(1).contract.path));
  const indexes = buildIndexes(state);
  assert.ok(indexes.lists.has(key));
  assert.ok(getPlacesOf(state).has(key));
  assert.equal(indexes.handovers.get(key + "#widgetId")[0].returns, "header:Item-Route");
  assert.equal(indexes.handovers.get(key + "@id")[0].returns, "response:id");
  const members = [{ member: "path_parameters:widgetId", kind: "identity", source: {
    handed_over_by: [{ operation: op(4).key, returns: "header:Item-Route" }],
  } }];
  op(4).contract.path = "/v1/jobs/{originId}/requests";
  completeHandoverContexts(state, {}, op(2), members);
  assert.ok(members[0].source.handed_over_by[0].context.some((b) => b.input === "path_parameters:workspaceId" && b.from_producer === "path_parameters:originId"));
  members[0].source.handed_over_by = [{ operation: op(4).key, returns: "header:Location" }];
  completeHandoverContexts(state, {}, op(2), members);
  assert.equal(members[0].source.handed_over_by[0].context, undefined);
  const { contentPairings } = await tool.module("content");
  const entities = [{ name: "settings.mode", type: "string" }, { name: "settings.note", type: "string" }];
  op(4).contract.path = op(1).contract.path;
  op(4).contract.body = { root: { type: "object" }, members: entities };
  op(2).contract.response = { variants: [{ status: 200, members: entities }] };
  const person = [{ member: "body:settings.mode", kind: "person" }];
  for (const [method, effect, expected] of [["GET", undefined, false], ["SCAN", undefined, true], ["PATCH", "read", true]]) {
    Object.assign(op(2).contract, { method, effect });
    assert.equal(contentPairings(state, getPlacesOf(state), op(4), person).length > 0, expected);
  }
  op(1).contract.method = "GET";
  assert.equal(buildIndexes(state).lists.has(key), false);
  const alternate = policyFixture(t, (p) => {
    p.operations.odata_segment_pattern = "^([^~]+)~(.*)$";
    p.operations.odata_key_pattern = "^key=(.+)$";
    p.success_status = "^201$";
  });
  const reader = await alternate.module("contract");
  assert.deepEqual(reader.segmentsOf("/staff/things~key=widget"), ["staff", "things", "{widget}"]);
  assert.deepEqual(reader.segmentsOf("/staff/things({id})"), ["staff", "things({id})"]);
  assert.deepEqual(reader.successVariants({ response: { variants: [{ status: 200 }, { status: 201 }] } }), [{ status: 201 }]);
});

test("prose recognizers govern cardinality and list members, with exact rendered client text", async (t) => {
  const tool = policyFixture(t, (p) => {
    p.prose.cardinality = "holds ([0-9_]+)";
    p.prose.cardinality_group_separator = "_";
    p.prose.supported_members = "Select ([^.]+)";
    p.prose.quoted_member = "'([^']+)'";
    p.prose.sentence_boundary = " / ";
    p.records_text = { required_option: "Required by the request. {reason}", scalar_element: "every key", object_element: "{array} item: {member}." };
  });
  const { onRequestMembers } = await tool.module("source-specs");
  const { completePersons } = await tool.module("forms");
  const corpus = fixture({ change(parts) {
    const op = parts.contracts[4];
    op.body.members.push({ name: "widgetIds", type: "array", items: { type: "string", format: "uuid" } });
    op.body.members.push({ name: "targets", type: "array", items: { type: "object", members: [{ name: "widgetId", type: "string", format: "uuid" }] } });
    const properties = parts.spec.definitions.CreateWidgetRequest.properties;
    properties.widgetIds = { type: "array", items: { type: "string" }, description: "The array holds 2_345 keys." };
    properties.targets = { type: "array", items: { type: "object", properties: { widgetId: { type: "string" } } }, description: "The array holds 4_123 targets." };
    op.query_parameters = { members: [{ name: "extra", type: "string", required: true }] };
    parts.rulings.names.push({ id: "N-EXTRA", section: "query_parameters", pattern: "^extra$", kind: "option", reason: "A required option in the test description." });
    parts.rulings.omissions.push(
      undocumented("OM-TEST-WIDGET-IDS", "fabric/4", "body:widgetIds", { description: "The array holds 2_345 keys." }),
      undocumented("OM-TEST-TARGETS", "fabric/4", "body:targets[].widgetId", { enclosing_descriptions: [{ member: "body:targets", description: "The array holds 4_123 targets." }] }),
    );
  } });
  t.after(corpus.remove);
  const get = buildAndRead(tool, corpus);
  const row = (name) => get("4").members.find((m) => m.member === name);
  assert.equal(row("body:widgetIds").many.max_items, 2345);
  assert.equal(row("body:widgetIds").many.element, "every key");
  assert.equal(row("body:targets[].widgetId").many.max_items, 4123);
  assert.equal(row("body:targets[].widgetId").many.element, "targets item: widgetId.");
  assert.equal(row("query_parameters:extra").reason, "Required by the request. A required option in the test description.");
  const { completeMany } = await tool.module("member-details");
  const inputArray = { name: "widgets", section: "query_parameters", descriptor: { type: "array" }, member: "query_parameters:widgets" };
  const unchanged = { kind: "identity", member: inputArray.member, source: {} };
  completeMany({ operation: { parameters: [{ in: "query", name: "widgets", description: "At most 17 elements." }] } }, {}, "fabric/4", [inputArray], [unchanged]);
  assert.equal(unchanged.many.max_items, undefined);
  const spec = (description) => ({ operation: { parameters: [{ in: "query", name: "fields", description }] } });
  const record = { members: [{ name: "title" }] };
  const contract = { query_parameters: { members: [{ name: "fields" }] } };
  assert.deepEqual([...onRequestMembers({}, contract, record, spec("Select 'title'."))], ["title"]);
  assert.deepEqual([...onRequestMembers({}, contract, record, spec("Supports `title`."))], []);
  const input = { member: "query_parameters:fields", section: "query_parameters", name: "fields", leaf: "fields", descriptor: { type: "string" } };
  const member = { member: input.member, kind: "person" };
  completePersons(spec("Introduction / Use the hh:mm format."), [input], [member]);
  assert.equal(member.form.evidence, "Use the hh:mm format.");
});

test("input keys, ruling groups, output vocabulary and request-address patterns follow their distinct owners", async (t) => {
  const tool = policyFixture(t, (p, file) => {
    const updaterFile = file("update-operations/config.json");
    const updater = read(updaterFile);
    updater.contract.topKeys.push("fixture_origin");
    updater.contract.bodyKeys.push("fixture_flag");
    writeFileSync(updaterFile, JSON.stringify(updater));
    p.input_format.keys.items.push("fixture_item");
    p.input_format.ruling_groups.fixture_extra = Object.keys(p.input_format.ruling_groups).length;
  });
  const corpus = fixture({ change(parts) {
    parts.contracts[4].fixture_origin = "sample";
    parts.contracts[4].body.fixture_flag = true;
    parts.rulings.fixture_extra = [];
  } });
  t.after(corpus.remove);
  buildAndRead(tool, corpus);
  const { contractInputProblems } = await tool.module("contract-inputs");
  const body = { members: [{ name: "tags", type: "array", items: { type: "string", fixture_item: true } }] };
  assert.deepEqual(contractInputProblems({ fixture_origin: "x", body }), []);
  body.members[0].items.unapproved_key = true;
  assert.equal(contractInputProblems({ body })[0].detail.key, "unapproved_key");
  const manifestFile = tool.file("derive-value-sources.manifest.json");
  const original = read(manifestFile);
  const rulingsFile = corpus.file("tools/rulings/value-source-rulings.json");
  const rulings = read(rulingsFile);
  rulings.members.push({ id: "M-PERSON", kind: "person", operation: "fabric/4", member: "body:displayName", reason: "A person supplies this fixture name." });
  writeFileSync(rulingsFile, JSON.stringify(rulings));
  assert.equal(run(tool.script, corpus.root, "build").status, 0);
  writeFileSync(manifestFile, JSON.stringify({ ...original, vocabularies: { ...original.vocabularies, kind: original.vocabularies.kind.filter((k) => k !== "person") } }));
  const invalid = run(tool.script, corpus.root, "check");
  assert.equal(invalid.status, 2);
  assert.match(invalid.stderr, /ruling_kind_invalid: "M-PERSON"/);
  const renamed = structuredClone(original);
  renamed.vocabularies.kind = renamed.vocabularies.kind.map((k) => k === "person" ? "fixture_author" : k);
  renamed.objects.record.by.fixture_author = renamed.objects.record.by.person;
  delete renamed.objects.record.by.person;
  writeFileSync(manifestFile, JSON.stringify(renamed));
  rulings.members[0].kind = "fixture_author";
  writeFileSync(rulingsFile, JSON.stringify(rulings));
  const get = buildAndRead(tool, corpus);
  assert.equal(get("4").members.find((row) => row.member === "body:displayName").kind, "fixture_author");
  rulings.members[0].kind = "person";
  writeFileSync(rulingsFile, JSON.stringify(rulings));
  writeFileSync(manifestFile, JSON.stringify({ ...original, patterns: { ...original.patterns, request_member: "^body:.+$" } }));
  const address = run(tool.script, corpus.root, "check");
  assert.equal(address.status, 1);
  assert.ok(address.json.detail.some((row) => row.code === "shape_value_invalid" && row.detail.expected === "~request_member"));
});

test("derivation consumes the shared Swagger enum extension and value list on annotated specs", async (t) => {
  const tool = policyFixture(t, (_, file) => {
    const swaggerFile = file("shared/swagger/config.json");
    const swagger = read(swaggerFile);
    Object.assign(swagger, { enumExtension: "x-fixture-enum", enumValues: "entries", binaryFormat: "octets", pathSections: ["routes", ...swagger.pathSections.slice(1)] });
    writeFileSync(swaggerFile, JSON.stringify(swagger));
  });
  const { completePersons } = await tool.module("forms");
  for (const [descriptor, expected] of [[{ type: "string", format: "octets" }, true], [{ type: "binary" }, true], [{ type: "string", format: "binary" }, false]]) {
    const row = { kind: "person", member: "body:$root" };
    completePersons(undefined, [{ member: row.member, section: "body", name: "$root", leaf: "$root", descriptor }], [row]);
    assert.equal(row.form?.named === "file-bytes", expected);
  }
  const corpus = fixture({ change(parts) {
    parts.spec.routes = parts.spec.paths;
    delete parts.spec.paths;
    parts.spec.definitions.Size = {
      enum: ["Small", "Large"],
      "x-fixture-enum": { entries: [{ value: "Small", description: "The compact choice." }, { value: "Large", description: "Extended." }] },
      "x-ms-enum": { values: [{ value: "Small", description: "Superseded." }] },
    };
  } });
  t.after(corpus.remove);
  const get = buildAndRead(tool, corpus);
  const record = get("4").members.find((row) => row.member === "body:size");
  assert.deepEqual(record.meanings, { Small: ["compact choice"], Large: ["Extended"] });
  const condition = get("1").lists[0].conditions.find((row) => row.member.endsWith(".size"));
  assert.deepEqual(condition.meanings, record.meanings);
});

test("new maintained policy files are guarded and configured diagnostics retain stable IDs", async (t) => {
  const tool = policyFixture(t, (p) => { p.messages.failure_detail = "{code} [{detail}]"; });
  const corpus = fixture();
  t.after(corpus.remove);
  const invalid = run(tool.script, corpus.root, "missing-mode");
  assert.equal(invalid.status, 2);
  assert.equal(invalid.stdout, "");
  assert.match(invalid.stderr, /mode_invalid \["missing-mode"\]/);
  const { refuseOutInsideCorpus } = await tool.module("files");
  const { loadCorpus } = await tool.module("corpus");
  const loaded = loadCorpus(corpus.root);
  const args = { corpus: corpus.root, sources: corpus.file("tools/sources/authoring"), rulings: corpus.file("tools/rulings/value-source-rulings.json") };
  for (const [directory, name] of [["shared/swagger", "config.json"], ["shared", "template.mjs"], ["job-tracking", "config.json"], ["update-operations", "config.json"]]) {
    assert.throws(() => refuseOutInsideCorpus({ ...args, out: tool.file(directory, name) }, loaded), /out_inside_corpus/);
  }
});

test("report caps real gap examples without losing input or required counts", (t) => {
  const corpus = fixture({ change(parts) {
    const fields = ["ownerHint", "teamHint", "labelHint", "keyHint"];
    for (const [i, name] of fields.entries()) parts.contracts[4].body.members.push({ name, type: "string", required: i < 2 });
    for (const name of fields) parts.spec.definitions.CreateWidgetRequest.properties[name] = { type: "string" };
    parts.rulings.names.push({ id: "G-FIXTURE", section: "body", pattern: "Hint$", kind: "gap", gap: "external:fixture",
      reason: "The fixture references a source outside this corpus." });
  } });
  t.after(corpus.remove);
  for (const cap of [3, 1]) {
    const tool = policyFixture(t, (p) => { if (cap !== 3) p.explicit_gap_examples = cap; });
    const result = run(tool.script, corpus.root, "report");
    assert.equal(result.status, 0, result.stderr);
    assert.equal(result.json.failures, 0);
    const group = result.json.explicit_gaps["external:fixture (ruling:G-FIXTURE)"];
    assert.equal(group.inputs, 4);
    assert.equal(group.required, 2);
    assert.equal(group.examples.length, cap);
  }
});
