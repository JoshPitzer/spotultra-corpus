import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { test } from "node:test";
import path from "node:path";
import { loadConfig } from "../lib/config.mjs";
import { planRequest } from "../lib/commands/plan.mjs";
import { request } from "./support/corpus.mjs";
import { config, upstreamSwagger } from "./support/fixture.mjs";
import { DELETE, GET, LIST, PROVENANCE, SOURCE, SPEC, addRequest, widgetScenario } from "./support/scenario.mjs";

function refreshBoth(commit) {
  return { source: SOURCE, commit, operations: [{ action: "refresh", plane: "fabric", id: "228", upstream: LIST }, { action: "refresh", plane: "fabric", id: "229", upstream: GET }] };
}

test("adds operations from upstream with every corpus file", (t) => {
  const scenario = widgetScenario({ seeded: false });
  t.after(scenario.remove);
  const result = scenario.apply(addRequest(scenario.upstream.commits[0]));
  assert.equal(result.applied, true);
  const contract = scenario.json("fabric/229/operation-contract/operation-contract.json");
  assert.equal(contract.path, "/v1/workspaces/{workspaceId}/widgets/{widgetId}");
  assert.equal(contract.execution_identity, "either");
  assert.deepEqual(contract.response.variants[0].members.map((member) => member.name), ["id", "displayName", "state"]);
  assert.deepEqual(scenario.json("fabric/229/execution-identity.json").delegated_scopes, { kind: "unspecified" });
  const index = scenario.json("index.json");
  assert.equal(index.count, 2);
  assert.equal(index.ids.fabric["229"].path, SPEC);
  assert.match(index.ids.fabric["229"].last_updated, /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/);
  assert.deepEqual(scenario.json("routing-index.json").entries.map((entry) => entry.id), ["228", "229"]);
  assert.match(scenario.text("fabric/229/when-to-use.md"), /update-operations: write this card/);
  assert.match(scenario.text("fabric/229/evidence.md"), /`"x-spotultra-spotultra-id": "229"` on the Fabric plane\.\n\n## Upstream source\n\n- Repository: https:\/\/example\.invalid\/specs\.git\n/);
  assert.equal(scenario.json("enum/1/mapping.json").usage.length, 2);
});

test("refuses a dirty working tree", (t) => {
  const scenario = widgetScenario();
  t.after(scenario.remove);
  writeFileSync(scenario.file("index.json"), `${scenario.text("index.json")}\n`);
  assert.throws(() => scenario.apply(refreshBoth(scenario.upstream.commits[0])), /uncommitted/);
});

test("refuses a request planned against another commit than the cache holds", (t) => {
  const scenario = widgetScenario();
  t.after(scenario.remove);
  scenario.useCommit(1);
  assert.throws(() => scenario.apply(refreshBoth(scenario.upstream.commits[0])), /planned against/);
});

test("plans a refresh for a changed operation and an add with the next id for a new one", (t) => {
  const scenario = widgetScenario({ snapshot: upstreamSwagger() });
  t.after(scenario.remove);
  scenario.useCommit(1);
  const comparison = {
    operations: [
      { source: SOURCE, plane: "fabric", id: "228", class: "unchanged", operationId: "Widgets_ListWidgets", path: "/v1/workspaces/{workspaceId}/widgets", spec: { file: SPEC }, upstream: { evidence: LIST } },
      { source: SOURCE, plane: "fabric", id: "229", class: "changed", operationId: "Widgets_GetWidget", path: "/v1/workspaces/{workspaceId}/widgets/{widgetId}", spec: { file: SPEC }, upstream: { evidence: GET } },
    ],
    new: [{ source: SOURCE, operationId: "Widgets_DeleteWidget", method: "DELETE", pathKey: "/v1/workspaces/{workspaceId}/widgets/{widgetId}", evidence: DELETE }],
  };
  const comparisonFile = request(scenario.work, "comparison.json", comparison);
  const plan = planRequest({ root: scenario.root, cache: scenario.cache, baseCache: scenario.baseCache, comparisonFile, sourceId: SOURCE, config });
  const cli = fileURLToPath(new URL("../update.mjs", import.meta.url));
  const printed = execFileSync(process.execPath, [cli, "plan", "--corpus", scenario.root, "--cache", scenario.cache, "--base-cache", scenario.baseCache, "--comparison", comparisonFile, "--source", SOURCE], { encoding: "utf8" });
  assert.equal(printed, JSON.stringify(plan, null, 2) + "\n");
  assert.deepEqual(plan.operations.map((operation) => [operation.action, operation.id]), [["refresh", "228"], ["refresh", "229"], ["add", "230"]]);
  assert.equal(plan.operations[2].spec, SPEC);
  assert.equal(plan.operations[2].label, "delete-widget");
  assert.equal(plan.base, scenario.base.commits[0]);
  assert.equal(scenario.status(), "");
});

test("refreshes changed operations and adds new ones, then rewrites nothing on a rerun of the refresh", (t) => {
  const scenario = widgetScenario({ snapshot: upstreamSwagger() });
  t.after(scenario.remove);
  scenario.useCommit(1);
  const refresh = { ...refreshBoth(scenario.upstream.commits[1]), base: scenario.base.commits[0] };
  refresh.operations.push({ action: "add", plane: "fabric", id: "230", spec: SPEC, label: "delete", upstream: DELETE });
  const first = scenario.apply(refresh, { baseCache: scenario.baseCache });
  assert.equal(first.applied, true);
  const contract = scenario.json("fabric/229/operation-contract/operation-contract.json");
  assert.ok(contract.response.variants[0].members.some((member) => member.name === "color" && member.enum_ref === 2));
  assert.equal(scenario.json("fabric/230/operation-contract/operation-contract.json").execution_identity, "delegated_only");
  assert.equal(scenario.json("fabric/230/execution-identity.json").execution_identity, "delegated_only");
  const evidence = scenario.text("fabric/229/evidence.md");
  assert.match(evidence, /## Upstream change\n\nThe spec copy was brought to `widget\/swagger.json`/);
  assert.match(evidence, /- `response\.variants\[200\]\.members\[\+color\]`/);
  assert.match(scenario.text("fabric/228/evidence.md"), /- `response\.variants\[200\]\.members\[value\]\.items\.members\[\+color\]`/);
  scenario.commit();
  assert.deepEqual(scenario.apply({ ...refresh, operations: refresh.operations.slice(0, 2) }, { baseCache: scenario.baseCache }).files, []);
  assert.throws(() => scenario.apply(refresh, { baseCache: scenario.baseCache }), /fabric\/230 is already in index\.json/);
});

test("writes nothing when the corpus and upstream changed the same value", (t) => {
  const changed = upstreamSwagger();
  changed.definitions.definitions.Widget.properties.displayName.maxLength = 10;
  const scenario = widgetScenario({ versions: [upstreamSwagger(), changed], snapshot: upstreamSwagger() });
  t.after(scenario.remove);
  const spec = scenario.json(SPEC);
  spec.definitions["widget.Widget"].properties.displayName.maxLength = 20;
  writeFileSync(scenario.file(SPEC), `${JSON.stringify(spec, null, 2)}\n`);
  scenario.commit();
  scenario.useCommit(1);
  const result = scenario.apply({ ...refreshBoth(scenario.upstream.commits[1]), base: scenario.base.commits[0] }, { baseCache: scenario.baseCache });
  assert.equal(result.applied, false);
  assert.deepEqual([...new Set(result.conflicts.flatMap((entry) => entry.conflicts.map((conflict) => conflict.path)))], ["definitions.widget.Widget.properties.displayName.maxLength"]);
  assert.equal(scenario.status(), "");
});

test("refuses to change an operation the request does not name", (t) => {
  const scenario = widgetScenario();
  t.after(scenario.remove);
  scenario.useCommit(1);
  const result = scenario.apply({ source: SOURCE, commit: scenario.upstream.commits[1], operations: [{ action: "refresh", plane: "fabric", id: "228", upstream: LIST }] });
  assert.equal(result.applied, false);
  assert.deepEqual(result.untouchedChanges.map((change) => change.operation), ["fabric/229"]);
  assert.equal(scenario.status(), "");
});

test("keeps a pinned operation on copies of its old definitions while another operation changes", (t) => {
  const scenario = widgetScenario();
  t.after(scenario.remove);
  scenario.useCommit(1);
  const contract = scenario.text("fabric/228/operation-contract/operation-contract.json");
  const result = scenario.apply({ source: SOURCE, commit: scenario.upstream.commits[1], pin: ["fabric/228"], operations: [{ action: "refresh", plane: "fabric", id: "229", upstream: GET }] });
  assert.equal(result.applied, true);
  const spec = scenario.json(SPEC);
  assert.equal(spec.paths["/v1/workspaces/{workspaceId}/widgets"].get.responses["200"].schema.$ref, "#/definitions/widget.Widgets.pinned");
  assert.equal(spec.definitions["widget.Widget.pinned"].properties.color, undefined);
  assert.ok(spec.definitions["widget.Widget"].properties.color);
  assert.equal(scenario.text("fabric/228/operation-contract/operation-contract.json"), contract);
  assert.ok(!result.files.some((file) => file.startsWith("fabric/228/")));
});

test("keeps a flag the cards fix while the contract still has its query member", (t) => {
  const scenario = widgetScenario();
  t.after(scenario.remove);
  const card = "fabric/229/what-it-does.md";
  const contractFile = "fabric/229/operation-contract/operation-contract.json";
  const contract = scenario.json(contractFile);
  contract.query_parameters = { members: [{ name: "preview", type: "boolean", required: true }] };
  writeFileSync(scenario.file(contractFile), `${JSON.stringify(contract, null, 2)}\n`);
  writeFileSync(scenario.file(card), scenario.text(card).replace("path: /v1/workspaces/{workspaceId}/widgets/{widgetId}", "path: /v1/workspaces/{workspaceId}/widgets/{widgetId}?preview=true"));
  scenario.commit();
  const derive = { operations: [{ action: "derive", plane: "fabric", id: "229", provenance: PROVENANCE }] };
  scenario.apply(derive);
  assert.match(scenario.text(card), /path: \/v1\/workspaces\/\{workspaceId\}\/widgets\/\{widgetId\}\?preview=true\n/);
  delete contract.query_parameters;
  writeFileSync(scenario.file(contractFile), `${JSON.stringify(contract, null, 2)}\n`);
  scenario.commit();
  scenario.apply(derive);
  assert.match(scenario.text(card), /path: \/v1\/workspaces\/\{workspaceId\}\/widgets\/\{widgetId\}\n/);
});

test("names the contract, member and enum when an enum reference has no enum", (t) => {
  const scenario = widgetScenario();
  t.after(scenario.remove);
  const contractFile = "fabric/229/operation-contract/operation-contract.json";
  const contract = scenario.json(contractFile);
  contract.response.variants[0].members.find((member) => member.name === "state").enum_ref = 99;
  writeFileSync(scenario.file(contractFile), `${JSON.stringify(contract, null, 2)}\n`);
  scenario.commit();
  assert.throws(() => scenario.apply({ operations: [{ action: "derive", plane: "fabric", id: "229", provenance: PROVENANCE }] }), /fabric\/229\/operation-contract\/operation-contract\.json response:200 member state: enum_ref 99 names an enum that does not exist/);
  assert.equal(scenario.status(), "");
});

test("refuses a request that leaves two operations with one id in a spec copy", (t) => {
  const scenario = widgetScenario();
  t.after(scenario.remove);
  const spec = scenario.json(SPEC);
  spec.paths["/v1/workspaces/{workspaceId}/widgets"].post = { ...spec.paths["/v1/workspaces/{workspaceId}/widgets"].get, operationId: "Widgets_CreateWidget" };
  writeFileSync(scenario.file(SPEC), `${JSON.stringify(spec, null, 2)}\n`);
  scenario.commit();
  const result = scenario.apply({ operations: [{ action: "derive", plane: "fabric", id: "228", provenance: PROVENANCE }] });
  assert.equal(result.applied, false);
  assert.deepEqual(result.duplicateOperations, [{ spec: SPEC, operation: "Fabric 228" }]);
  assert.equal(scenario.status(), "");
});

test("publishes the same subtype fields and branches with the configured Swagger discriminator extension", (t) => {
  function publish(discriminatorValue) {
    const version = upstreamSwagger();
    version.swagger.paths["/workspaces/{workspaceId}/widgets/{widgetId}"].get.parameters.push({
      name: "widget", in: "body", schema: { $ref: "./definitions.json#/definitions/Widget" },
    });
    const definitions = version.definitions.definitions;
    definitions.Widget.discriminator = "kind";
    definitions.Widget.properties.kind = { type: "string" };
    definitions.Blue = { allOf: [{ $ref: "#/definitions/Widget" }], [discriminatorValue]: "Blue", properties: { shade: { type: "string" } } };
    const scenario = widgetScenario({ versions: [version], seeded: false });
    t.after(scenario.remove);
    const settings = JSON.parse(readFileSync(new URL("../config.json", import.meta.url), "utf8"));
    const vocabulary = { ...config.authoring.swagger, discriminatorValue };
    settings.swaggerConfig = path.join(scenario.work, "swagger.json");
    const file = path.join(scenario.work, "updater.json");
    writeFileSync(settings.swaggerConfig, JSON.stringify(vocabulary));
    writeFileSync(file, JSON.stringify(settings));
    const result = scenario.apply(addRequest(scenario.upstream.commits[0]), { config: loadConfig(file) });
    assert.equal(result.applied, true);
    const copied = Object.values(scenario.json(SPEC).definitions).find((schema) => schema[discriminatorValue] === "Blue");
    assert.ok(copied?.properties.shade);
    const contract = scenario.text("fabric/229/operation-contract/operation-contract.json");
    const published = JSON.parse(contract);
    const directory = scenario.json("fabric/229/operation-contract/operation-contract-value-directory.json");
    assert.ok(directory.members.some((member) => member.member === "body:shade"));
    assert.ok(published.body.discriminators[0].branches.some((branch) => branch.value === "Blue" && branch.members.includes("shade")));
    const variant = published.response.variants[0];
    assert.ok(variant.members.some((member) => member.name === "shade"));
    assert.ok(variant.discriminators.some((item) => item.branches.some((branch) => branch.value === "Blue" && branch.members.includes("shade"))));
    return contract;
  }
  assert.equal(publish("x-fixture-variant"), publish(config.authoring.swagger.discriminatorValue));
});

test("applies a renamed operation section and action step and publishes configured result labels", (t) => {
  const scenario = widgetScenario({ seeded: false });
  t.after(scenario.remove);
  const changed = structuredClone(config);
  const actions = changed.request.actions;
  changed.request.sections.operations = "changes";
  actions.add.step = actions.refresh.step = "fromMirror";
  actions.add.outcome = "recorded";
  changed.enums.outcomes = { matched: "reuse", allocated: "reserve", extended: "grow" };
  const { operations, ...source } = addRequest(scenario.upstream.commits[0]);
  const applied = scenario.apply({ ...source, changes: operations }, { config: changed });
  assert.equal(applied.applied, true);
  assert.deepEqual(applied.operations.map((result) => result.action), ["recorded", "recorded"]);
  const enumActions = applied.operations.flatMap((operation) => operation.enumActions);
  assert.ok(enumActions.some((entry) => entry.action === "reserve"));
  assert.ok(enumActions.every((entry) => entry.action !== "reuse"));
  assert.equal(scenario.json("index.json").count, 2);
});

test("an alternate shared UUID format reaches the published parameter and its value-directory instruction", (t) => {
  const version = upstreamSwagger();
  version.swagger.paths["/workspaces/{workspaceId}/widgets/{widgetId}"].get.parameters.push({
    in: "query", name: "owner", type: "string", format: "fixture-id",
  });
  const scenario = widgetScenario({ versions: [version], seeded: false });
  t.after(scenario.remove);
  const settings = JSON.parse(readFileSync(new URL("../config.json", import.meta.url), "utf8"));
  settings.swaggerConfig = path.join(scenario.work, "swagger.json");
  writeFileSync(settings.swaggerConfig, JSON.stringify({ ...config.authoring.swagger, uuidFormat: "fixture-id" }));
  const file = path.join(scenario.work, "updater.json");
  writeFileSync(file, JSON.stringify(settings));
  assert.equal(scenario.apply(addRequest(scenario.upstream.commits[0]), { config: loadConfig(file) }).applied, true);
  const contract = scenario.json("fabric/229/operation-contract/operation-contract.json");
  assert.equal(contract.query_parameters.members.find((member) => member.name === "owner").format, "fixture-id");
  const directory = scenario.json("fabric/229/operation-contract/operation-contract-value-directory.json");
  assert.match(directory.members.find((member) => member.member === "query_parameters:owner").instruction, /specific owner/);
});

test("shared layout selects updater inputs, publication destinations and operation annotations", (t) => {
  const scenario = widgetScenario({ seeded: false });
  t.after(scenario.remove);
  const settings = JSON.parse(readFileSync(new URL("../config.json", import.meta.url), "utf8"));
  const layout = JSON.parse(readFileSync(new URL("../../shared/corpus-layout/config.json", import.meta.url), "utf8"));
  const original = { ...layout.paths };
  layout.paths.index = "moved/index.json";
  layout.paths.routing = "moved/routes.json";
  layout.paths.authoring = "moved/authoring";
  layout.paths.contract = "metadata/contract.json";
  layout.paths.valueDirectory = "references/directory.json";
  layout.annotations = { id: "x-fixture-id", plane: "x-fixture-plane" };
  mkdirSync(scenario.file("moved"), { recursive: true });
  for (const key of ["index", "routing", "authoring"]) renameSync(scenario.file(original[key]), scenario.file(layout.paths[key]));
  scenario.commit();
  settings.layoutConfig = path.join(scenario.work, "layout.json");
  writeFileSync(settings.layoutConfig, JSON.stringify(layout));
  const custom = path.join(scenario.work, "updater.json");
  writeFileSync(custom, JSON.stringify(settings));
  const request = addRequest(scenario.upstream.commits[0]);
  const spec = SPEC.replace(original.authoring, layout.paths.authoring);
  for (const entry of request.operations) entry.spec = spec;
  const result = scenario.apply(request, { config: loadConfig(custom) });
  assert.equal(result.applied, true);
  assert.equal(scenario.json(layout.paths.index).count, 2);
  assert.equal(scenario.json(layout.paths.routing).entries.length, 2);
  const operation = Object.values(scenario.json(spec).paths).map((item) => item.get).find((op) => op?.[layout.annotations.id] === "229");
  assert.equal(operation[layout.annotations.plane], "Fabric");
  const keys = loadConfig(custom).authoring.operationKeys;
  const annotationOrder = [keys.label, layout.annotations.id, layout.annotations.plane, keys.host, keys.basePath, keys.fullPath];
  assert.deepEqual(Object.keys(operation).filter((key) => annotationOrder.includes(key)), annotationOrder);
  assert.equal(scenario.json("fabric/229/" + layout.paths.contract).operation, "Widgets_GetWidget");
  assert.ok(scenario.json("fabric/229/" + layout.paths.valueDirectory).members.length > 0);
  assert.equal(existsSync(scenario.file("fabric/229/" + original.contract)), false);
});
