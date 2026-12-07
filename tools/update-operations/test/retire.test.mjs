import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { pendingCards } from "../lib/commands/pending.mjs";
import { planRequest } from "../lib/commands/plan.mjs";
import { loadConfig, repositoryRoot } from "../lib/config.mjs";
import { readJson } from "../lib/files.mjs";
import { request } from "./support/corpus.mjs";
import { config, temporary, upstreamSwagger, write } from "./support/fixture.mjs";
import { DELETE, GET, LIST, SOURCE, SPEC, widgetScenario } from "./support/scenario.mjs";

const VALUE_SOURCE = "fabric/229/operation-contract/operation-contract-value-source.json";
const VALUE_DIRECTORY = "fabric/229/operation-contract/operation-contract-value-directory.json";
const evidence = "Microsoft no longer publishes Widgets_GetWidget; its spec was last seen at the fixture's first commit.";
const entry = { action: "retire", plane: "fabric", id: "229", removed_on: null, evidence, replaced_by: [{ operation: "fabric/228" }] };

test("a stored updater configuration resolves the same retirement and deprecation rules through the checker settings", (t) => {
  const scratch = temporary("retirement-config-");
  t.after(scratch.remove);
  const settings = readJson(path.join(repositoryRoot, "tools/update-operations/config.json"));
  write(scratch.directory, "config.json", { ...settings, checkConfig: "tools/check-corpus/config.json" });
  const loaded = loadConfig(path.join(scratch.directory, "config.json"));
  assert.deepEqual(loaded.retirement.marker, config.retirement.marker);
  assert.deepEqual(loaded.deprecation.marker, config.deprecation.marker);
});

function retiredScenario(t, options) {
  const scenario = widgetScenario(options);
  t.after(scenario.remove);
  write(scenario.root, VALUE_SOURCE, { members: [] });
  scenario.commit();
  return scenario;
}

const frontMatter = (text) => text.slice(0, text.indexOf("\n---\n") + 5);

const statementOf = (text) => text.split("## What it does\n\n")[1].split("\n")[0];

test("retires an operation: marker, removed files and reduced cards", (t) => {
  const scenario = retiredScenario(t);
  const contract = scenario.text("fabric/229/operation-contract/operation-contract.json");
  const identity = scenario.text("fabric/229/execution-identity.json");
  const routing = scenario.text("routing-index.json");
  const searchTerms = scenario.text("fabric/229/search-terms.md");
  const before = Object.fromEntries(config.corpus.cards.map((card) => [card, scenario.text(`fabric/229/${card}.md`)]));
  const result = scenario.apply({ operations: [entry] });
  assert.equal(result.applied, true);
  assert.deepEqual(result.operations, [{ id: "229", plane: "fabric", action: "retired", replacedBy: ["fabric/228"], cards: ["what-it-does", "when-to-use", "use-cases", "disambiguation", "evidence"] }]);
  const index = scenario.json("index.json");
  assert.deepEqual(index.ids.fabric["229"].retired, { removed_on: null, evidence, replaced_by: [{ operation: "fabric/228" }] });
  assert.deepEqual(Object.keys(index.ids.fabric["229"]), ["path", "last_updated", "retired"]);
  assert.equal(existsSync(scenario.file(VALUE_SOURCE)), false);
  assert.equal(existsSync(scenario.file(VALUE_DIRECTORY)), false);
  assert.equal(scenario.text("fabric/229/operation-contract/operation-contract.json"), contract);
  assert.equal(scenario.text("fabric/229/execution-identity.json"), identity);
  assert.equal(scenario.text("routing-index.json"), routing);
  assert.equal(scenario.text("fabric/229/search-terms.md"), searchTerms);
  for (const card of config.corpus.cards) assert.equal(frontMatter(scenario.text(`fabric/229/${card}.md`)), frontMatter(before[card]));
  const whatItDoes = scenario.text("fabric/229/what-it-does.md");
  assert.equal(statementOf(whatItDoes), "Retired: Microsoft no longer publishes this operation. Use fabric/228 (`Widgets_ListWidgets`) instead.");
  assert.match(whatItDoes, /\n# Fabric 229 — Widgets_GetWidget\n\n## Operation\n\nGET `\/v1\/workspaces\/\{workspaceId\}\/widgets\/\{widgetId\}` — Fabric plane, `api\.fabric\.microsoft\.com`\.\n\n## What it does\n/);
  assert.match(scenario.text("fabric/229/disambiguation.md"), /### Fabric 228 — Widgets_ListWidgets\n\nThis operation is retired, and Fabric 228 replaces it\.\n\nChoose Fabric 228 when: you need what this operation did\.\n/);
  assert.match(scenario.text("fabric/229/evidence.md"), /## Spec source\n\n`tools\/sources\/authoring\/widgets\/actions\/widget\.json` — the operation located by `"x-spotultra-spotultra-id": "229"` on the Fabric plane\.\n\n## Retirement\n\nMicrosoft no longer publishes Widgets_GetWidget; [^\n]*\n\n- Removed on: not stated by the recorded evidence\n- Last published at: <!-- update-operations: write this card -->\n- Replaced by: fabric\/228 \(`Widgets_ListWidgets`\)\.\n$/);
  assert.ok(pendingCards({ root: scenario.root, config }).pending.includes("fabric/229/evidence.md"));
});

test("a second run on its own result writes nothing, and a changed marker leaves the cards alone", (t) => {
  const scenario = retiredScenario(t);
  scenario.apply({ operations: [entry] });
  scenario.commit();
  assert.deepEqual(scenario.apply({ operations: [entry] }).files, []);
  const cards = scenario.text("fabric/229/what-it-does.md");
  const result = scenario.apply({ operations: [{ ...entry, evidence: `${evidence} Confirmed again.` }] });
  assert.deepEqual(result.files, ["index.json"]);
  assert.equal(scenario.text("fabric/229/what-it-does.md"), cards);
});

test("states a removal date, conditions and several replacements, or that there is none", (t) => {
  const scenario = retiredScenario(t, { versions: [upstreamSwagger({ withNew: true })] });
  scenario.apply({ source: SOURCE, commit: scenario.upstream.commits[0], operations: [{ action: "add", plane: "fabric", id: "230", spec: SPEC, label: "delete", upstream: DELETE }] });
  scenario.commit();
  scenario.apply({ operations: [{ ...entry, removed_on: "2026-03-31", replaced_by: [{ operation: "fabric/228", when: "listing widgets" }, { operation: "fabric/230" }] }] });
  assert.equal(statementOf(scenario.text("fabric/229/what-it-does.md")), "Retired: Microsoft stopped publishing this operation on March 31, 2026. Use fabric/228 (`Widgets_ListWidgets`) when listing widgets or fabric/230 (`Widgets_DeleteWidget`) instead.");
  assert.match(scenario.text("fabric/229/disambiguation.md"), /Choose Fabric 228 when: listing widgets\.\n[\s\S]*### Fabric 230 — Widgets_DeleteWidget/);
  const other = retiredScenario(t);
  other.apply({ operations: [{ action: "retire", plane: "fabric", id: "229", removed_on: null, evidence, no_replacement: { reason: "Microsoft publishes no successor." } }] });
  assert.equal(statementOf(other.text("fabric/229/what-it-does.md")), "Retired: Microsoft no longer publishes this operation, and no operation replaces it. Microsoft publishes no successor.");
  assert.match(other.text("fabric/229/disambiguation.md"), /## Commonly confused with\n\nThis operation is retired, and no operation replaces it, so none is confused with it\. Microsoft publishes no successor\.\n$/);
});

test("refuses a request the retirement marker rules refuse, naming the field", (t) => {
  const scenario = retiredScenario(t);
  const refused = (change, pattern) => assert.throws(() => scenario.apply({ operations: [{ ...entry, ...change }] }), pattern);
  refused({ replaced_by: [{ operation: "fabric/229" }] }, /\(fabric\/229\) replaced_by\[0\]\.operation: fabric\/229 is the retired operation itself/);
  refused({ replaced_by: [{ operation: "fabric/9" }] }, /replaced_by\[0\]\.operation: fabric\/9 is not in the index/);
  refused({ replaced_by: [{ operation: "fabric/228" }], no_replacement: { reason: "None." } }, /\(fabric\/229\): has both replaced_by and no_replacement/);
  refused({ replaced_by: undefined }, /has neither replaced_by nor no_replacement/);
  refused({ removed_on: "2026-02-30" }, /removed_on: "2026-02-30" must be null or a real calendar date/);
  refused({ evidence: " " }, /evidence: must be a non-blank string/);
  assert.throws(() => scenario.apply({ operations: [{ action: "retire", plane: "fabric", id: "229", evidence, replaced_by: [{ operation: "fabric/228" }] }] }), /removed_on: is required/);
  assert.equal(scenario.status(), "");
});

test("refuses a replacement that is retired, already or in the same request", (t) => {
  const scenario = retiredScenario(t);
  const both = [entry, { ...entry, id: "228", replaced_by: [{ operation: "fabric/229" }] }];
  assert.throws(() => scenario.apply({ operations: both }), /\(fabric\/228\) replaced_by\[0\]\.operation: fabric\/229 is itself retired/);
  scenario.apply({ operations: [entry] });
  scenario.commit();
  assert.throws(() => scenario.apply({ operations: [both[1]] }), /fabric\/229 is itself retired/);
});

test("refuses to refresh, deprecate or otherwise change a retired operation", (t) => {
  const scenario = retiredScenario(t);
  assert.throws(() => scenario.apply({ operations: [entry, { action: "deprecate", plane: "fabric", id: "229", date: null, replacedBy: ["fabric/228"], basis: "x", sources: ["y"] }] }), /fabric\/229 is retired by operations\[0\] \(fabric\/229\) and cannot also be named by deprecate/);
  scenario.apply({ operations: [entry] });
  scenario.commit();
  assert.throws(() => scenario.apply({ source: SOURCE, commit: scenario.upstream.commits[0], operations: [{ action: "refresh", plane: "fabric", id: "229", upstream: GET }] }), /id: fabric\/229 is retired; refresh never changes a retired operation/);
});

test("pins a retired operation whenever a request changes its spec copy", (t) => {
  const changed = upstreamSwagger();
  delete changed.definitions.definitions.Widget.properties.displayName;
  const scenario = retiredScenario(t, { versions: [upstreamSwagger(), changed] });
  scenario.apply({ operations: [entry] });
  scenario.commit();
  const contract = scenario.text("fabric/229/operation-contract/operation-contract.json");
  scenario.useCommit(1);
  const result = scenario.apply({ source: SOURCE, commit: scenario.upstream.commits[1], operations: [{ action: "refresh", plane: "fabric", id: "228", upstream: LIST }] });
  assert.equal(result.applied, true, JSON.stringify(result));
  assert.equal(scenario.text("fabric/229/operation-contract/operation-contract.json"), contract);
  assert.match(readFileSync(scenario.file(SPEC), "utf8"), /\.pinned/);
});

test("plans no refresh for a retired operation that a comparison still matches", (t) => {
  const scenario = widgetScenario({ snapshot: upstreamSwagger() });
  t.after(scenario.remove);
  scenario.apply({ operations: [entry] });
  scenario.commit();
  scenario.useCommit(1);
  const comparison = {
    operations: [
      { source: SOURCE, plane: "fabric", id: "228", class: "changed", operationId: "Widgets_ListWidgets", path: "/v1/workspaces/{workspaceId}/widgets", spec: { file: SPEC }, upstream: { evidence: LIST } },
      { source: SOURCE, plane: "fabric", id: "229", class: "retired", operationId: "Widgets_GetWidget", path: "/v1/workspaces/{workspaceId}/widgets/{widgetId}", spec: { file: SPEC }, upstream: { evidence: GET } },
    ],
    new: [],
  };
  const plan = planRequest({ root: scenario.root, cache: scenario.cache, baseCache: scenario.baseCache, comparisonFile: request(scenario.work, "comparison.json", comparison), sourceId: SOURCE, config });
  assert.deepEqual(plan.operations.map((operation) => [operation.action, operation.id]), [["refresh", "228"]]);
});
