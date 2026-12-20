import assert from "node:assert/strict";
import { readFileSync, writeFileSync } from "node:fs";
import { test } from "node:test";
import { pathToFileURL } from "node:url";
import { fixture, reviewedFor, run, snapshot, undocumented } from "./support/fixture.mjs";
import { generatorFixture } from "./support/generator.mjs";

const read = (file) => JSON.parse(readFileSync(file, "utf8"));
const save = (file, value) => writeFileSync(file, JSON.stringify(value));

function expectPass(result) {
  assert.equal(result.status, 0, result.stderr + result.stdout);
  assert.equal(result.json.failures, 0);
}

test("build and check publish every admitted array-object leaf and reject the adjacent depth", (t) => {
  const tool = generatorFixture(t);
  const config = read(tool.configFile);
  for (const root of [false, true]) {
    for (const depth of [1, 2, 3]) {
      let item = { type: "object", members: [{ name: "switch", type: "boolean", required: true }, { name: "level", type: "string", enum_ref: 1 }, { name: "time", type: "string" }] };
      for (let i = 0; i < depth; i++) item = { type: "array", items: item };
      let schema = { type: "object", properties: { switch: { type: "boolean" }, level: { type: "string" }, time: { type: "string", description: "Use the hh:mm format." } } };
      for (let i = 0; i < depth; i++) schema = { type: "array", items: schema };
      const base = "body:" + (root ? "$root" : "matrix") + "[]".repeat(depth);
      const corpus = fixture({ change(parts) {
        if (root) {
          parts.contracts[4].body = { root: item, required: true };
          parts.rulings.choices = [];
          parts.spec.paths[parts.contracts[4].path].post.parameters.find((v) => v.in === "body").schema = schema;
        } else {
          parts.contracts[4].body.members.push({ name: "matrix", required: true, ...item });
          parts.spec.definitions.CreateWidgetRequest.properties.matrix = schema;
        }
        parts.rulings.omissions.push(undocumented("OM-TEST-TIME", "fabric/4", `${base}.time`, { description: "Use the hh:mm format." }));
      } });
      t.after(corpus.remove);
      const limit = depth + Number(root);
      config.traversal.item_member_depth = limit - 1;
      save(tool.configFile, config);
      const before = snapshot(corpus.root);
      const denied = run(tool.script, corpus.root, "build");
      assert.equal(denied.status, 1, denied.stderr + denied.stdout);
      assert.equal(denied.json.written, 0);
      assert.ok(denied.json.detail.some((f) => f.detail?.problem === "items_members_not_enumerable"));
      assert.deepEqual(snapshot(corpus.root), before);

      config.traversal.item_member_depth = limit;
      save(tool.configFile, config);
      expectPass(run(tool.script, corpus.root, "build"));
      const doc = read(corpus.derived("4"));
      const leaves = doc.members.filter((m) => m.member.startsWith(base));
      assert.equal(leaves.find((row) => row.member.endsWith(".time")).form.named, "time-of-day-hh:mm");
      assert.deepEqual(leaves.map((r) => [r.member, r.required, r.kind, r.source]), [
        [base + ".switch", true, "fixed_values", { values: [false, true] }],
        [base + ".level", false, "fixed_values", { enum_ref: 1 }],
        [base + ".time", false, "person", undefined],
      ]);
      expectPass(run(tool.script, corpus.root, "check"));
      doc.members.splice(doc.members.findIndex((m) => m.member === base + ".switch"), 1);
      save(corpus.derived("4"), doc);
      const stale = run(tool.script, corpus.root, "check");
      assert.equal(stale.status, 1);
      assert.ok(stale.json.detail.some((f) => f.code === "file_stale" && f.op === "fabric/4"));
    }
  }
});

function configureLabels(tool) {
  const config = read(tool.configFile);
  const file = tool.file("derive-value-sources.manifest.json");
  const manifest = read(file);
  const selector = { compare: "condition", paging: "paging", kind: "record" };
  for (const key of ["document","scope","paging","compare","applies_to","applied","fill","kind"]) {
    const original = manifest.vocabularies[key];
    for (const role of original) {
      const label = "sample_" + role;
      const rule = config.published_roles[key]?.roles[role];
      if (typeof rule === "string") config.published_roles[key].roles[role] = label;
      else if (rule?.label) rule.label = label;
      if (selector[key]) {
        const by = manifest.objects[selector[key]].by;
        by[label] = by[role];
        delete by[role];
      }
    }
    manifest.vocabularies[key] = original.map((r) => "sample_" + r).reverse();
  }
  config.attribution.ruling_prefix = "decision:";
  for (const key of ["basis", "max_items_basis"]) manifest.patterns[key] = manifest.patterns[key].replace("ruling:", "decision:");
  save(file, manifest);
  save(tool.configFile, config);
}

test("renamed public roles reach each paging variant, list conditions, operation references and rulings", async (t) => {
  const tool = generatorFixture(t);
  configureLabels(tool);
  for (const paging of ["continuation", "offset", "first-page-only", "none"]) {
    const corpus = fixture({ change(parts) {
      const list = parts.contracts[1];
      const variant = list.response.variants[0];
      variant.members[0].items.members.push({ name: "count", type: "integer" }, { name: "date", type: "string", format: "date-time" });
      list.query_parameters = { members: [{ name: "size", type: "string", enum_ref: 1 }] };
      parts.spec.paths["/v1/workspaces/{workspaceId}/widgets"].get.parameters.push({ in: "query", name: "size", type: "string" });
      if (paging !== "continuation") delete variant.pagination;
      if (paging === "offset") list.query_parameters.members.push({ name: "$skip", type: "integer" }, { name: "$top", type: "integer" });
      if (paging === "first-page-only") variant.members.push({ name: "NextMarker", type: "string" });
      parts.contracts[4].body.members.push({ name: "levels", type: "array", items: { type: "string", enum_ref: 1 } });
      parts.contracts[4].body.members.push({ name: "widgetIds", type: "array", items: { type: "string", format: "uuid" } });
      Object.assign(parts.spec.definitions.CreateWidgetRequest.properties, {
        levels: { type: "array", items: { type: "string" } },
        widgetIds: { type: "array", items: { type: "string", format: "uuid" } },
      });
      parts.rulings.element_limits.push({ id: "E-SIZE", operation: "fabric/4", members: ["body:widgetIds"], max_items: 3,
        evidence: "The fixture permits three items.", reason: "This limit belongs to the fixture author." });
      parts.rulings.members.push({ id: "M-HINT", kind: "sample_person", operation: "fabric/4", member: "body:displayName", reason: "This input is supplied by the fixture author." });
    } });
    t.after(corpus.remove);
    const config = read(tool.configFile);
    config.tenant_scope_hosts = paging === "none" ? ["api.fabric.microsoft.com"] : [];
    save(tool.configFile, config);
    expectPass(run(tool.script, corpus.root, "build"));
    expectPass(run(tool.script, corpus.root, "check"));
    const get = (id) => read(corpus.derived(id));
    const list = get("1").lists[0];
    const source = get("2").members.find((m) => m.member === "path_parameters:widgetId").source;
    assert.equal(list.paging.by, "sample_" + paging);
    assert.deepEqual(source.paging, list.paging);
    assert.equal(list.scope, paging === "none" ? "sample_tenant" : "sample_caller");
    assert.equal(source.scope, list.scope);
    for (const id of ["1","2","3","4"]) assert.equal(get(id).document, "sample_operation-contract-value-source");
    const conditions = list.conditions.concat(get("3").lists[0].conditions);
    assert.deepEqual(new Set(conditions.map((v) => v.compare)), new Set(["identity","fixed_values","value","date","number","child_list"].map((v) => "sample_" + v)));
    assert.deepEqual(new Set(conditions.map((v) => v.applied)), new Set(["sample_filter","sample_after-reading"]));
    const op = get("4");
    assert.equal(op.members.find((r) => r.member === "body:levels").source.applies_to, "sample_items");
    assert.equal(op.members.find((r) => r.member === "body:displayName").basis, "decision:M-HINT");
    assert.equal(op.choices[0].basis, "decision:CH-WIDGET-SHAPE");
    const many = op.members.find((row) => row.member === "body:widgetIds").many;
    assert.equal(many.max_items_basis, "decision:E-SIZE");
    assert.equal(many.fill, paging === "first-page-only" ? "sample_named" : "sample_either");
    if (paging === "continuation") {
      const module = (name) => import(pathToFileURL(tool.file("derive-value-sources", name + ".mjs")));
      const { loadCorpus } = await module("corpus");
      const { loadManifest } = await module("manifest");
      const { loadRulings } = await module("rulings");
      const { check } = await module("validation");
      const format = loadManifest(tool.file("derive-value-sources.manifest.json"));
      const state = loadCorpus(corpus.root);
      const decisions = loadRulings(corpus.file("tools/rulings/value-source-rulings.json"), format.vocabularies.kind);
      const docs = new Map([...state.live.keys()].map((key) => [key, get(key.split("/")[1])]));
      const conditions = docs.get("fabric/1").lists[0].conditions;
      conditions.find((c) => c.compare === "sample_fixed_values" && c.enum_ref === 1).enum_ref = 999;
      const source = docs.get("fabric/2").members.find((row) => row.member === "path_parameters:widgetId").source;
      source.paging = { by: "sample_continuation" };
      const failures = check(state, decisions, docs, format);
      assert.ok(failures.some((f) => f.code === "enum_missing"));
      assert.ok(failures.some((f) => f.code === "paging_not_continuable"));
    }
    assert.ok(Object.hasOwn(run(tool.script, corpus.root, "report").json.bases, "ruling"));
  }
});

test("manifest refusal formatting and inconsistent publication roles are deterministic and write nothing", (t) => {
  const tool = generatorFixture(t);
  const corpus = fixture();
  t.after(corpus.remove);
  const manifestFile = tool.file("derive-value-sources.manifest.json");
  const original = read(manifestFile);
  const config = read(tool.configFile);
  const before = snapshot(corpus.root);
  for (const [template, expected] of [["{code}: {detail}", "Error: manifest_invalid: rules_file"], ["{code} [{detail}]", "Error: manifest_invalid [rules_file]"]]) {
    config.messages.failure_detail = template;
    save(tool.configFile, config);
    save(manifestFile, { ...original, vocabularies: { ...original.vocabularies, rules_file: [] } });
    const result = run(tool.script, corpus.root, "build");
    assert.equal(result.status, 2);
    assert.equal(result.stderr.split("\n")[0], expected);
    assert.equal(result.stdout, "");
    assert.deepEqual(snapshot(corpus.root), before);
  }
  const inconsistent = structuredClone(original);
  inconsistent.vocabularies.paging = ["unmapped", ...inconsistent.vocabularies.paging.slice(1)];
  save(manifestFile, inconsistent);
  const result = run(tool.script, corpus.root, "build");
  assert.equal(result.status, 2);
  assert.match(result.stderr, /manifest_invalid.*paging/);
  assert.deepEqual(snapshot(corpus.root), before);
});

test("list reach publishes the manifest's sole default basis through build, check and dump", (t) => {
  const tool = generatorFixture(t);
  const corpus = fixture({ change(parts) {
    parts.contracts[1].query_parameters = { members: [{ name: "recursive", type: "boolean" }] };
    parts.spec.paths["/v1/workspaces/{workspaceId}/widgets"].get.parameters.push({ in: "query", name: "recursive", type: "boolean", description: "Recursive defaults to true." });
    parts.rulings.list_reach.push({ id: "LR-FIXTURE", query_inputs: ["recursive"], input: "query_parameters:recursive",
      default: true, evidence: "Recursive defaults to true.", whole_list: "Include nested records.",
      reviewed: reviewedFor("fabric/1", { description: "Recursive defaults to true." }),
      reason: "The source describes the recursive default for this list." });
  } });
  t.after(corpus.remove);
  const manifestFile = tool.file("derive-value-sources.manifest.json");
  const manifest = read(manifestFile);
  const dump = tool.file("fixture.dump.json");
  for (const label of ["prose", "source-description"]) {
    manifest.vocabularies.default_basis = [label];
    save(manifestFile, manifest);
    expectPass(run(tool.script, corpus.root, "build"));
    expectPass(run(tool.script, corpus.root, "check"));
    expectPass(run(tool.script, corpus.root, "dump", "--out", dump));
    const reach = read(corpus.derived("1")).lists[0].reach[0];
    assert.equal(reach.default_basis, label);
    assert.deepEqual(read(dump)["fabric/1"].lists[0].reach[0], reach);
    assert.equal(run(tool.script, corpus.root, "build").json.written, 0);
  }
  const before = snapshot(corpus.root);
  for (const labels of [[], ["first", "second"]]) {
    manifest.vocabularies.default_basis = labels;
    save(manifestFile, manifest);
    const result = run(tool.script, corpus.root, "build");
    assert.equal(result.status, 2);
    assert.match(result.stderr, /manifest_invalid.*default_basis/);
    assert.deepEqual(snapshot(corpus.root), before);
  }
});
