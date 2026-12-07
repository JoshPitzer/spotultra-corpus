import assert from "node:assert/strict";
import { writeFileSync } from "node:fs";
import { test } from "node:test";
import { upstreamSwagger, write } from "./support/fixture.mjs";
import { DELETE, GET, LIST, SOURCE, SPEC, widgetScenario } from "./support/scenario.mjs";

const entry = { action: "deprecate", plane: "fabric", id: "228", date: "2027-03-31", replacedBy: ["fabric/229"], basis: "The spec says so.", sources: ["widget/swagger.json"] };

function limitations(scenario) {
  return scenario.text("fabric/228/what-it-does.md").split("\n").filter((line) => line.startsWith("Deprecated:"));
}

const indexEntry = (scenario, id = "228") => scenario.json("index.json").ids.fabric[id];

test("marks an operation deprecated in its cards and its index entry, idempotently", (t) => {
  const scenario = widgetScenario();
  t.after(scenario.remove);
  const before = indexEntry(scenario);
  scenario.apply({ operations: [entry] });
  assert.match(scenario.text("fabric/228/what-it-does.md"), /Deprecated: Microsoft marks this operation as deprecated, to be retired on March 31, 2027\. Use fabric\/229 \(`Widgets_GetWidget`\) instead\.\n$/);
  assert.match(scenario.text("fabric/228/evidence.md"), /## Deprecation\n\nThe spec says so\.\n\n- widget\/swagger\.json\n$/);
  const after = indexEntry(scenario);
  assert.deepEqual(Object.keys(after), ["path", "last_updated", "deprecated"]);
  assert.equal(after.path, before.path);
  assert.equal(after.last_updated, before.last_updated);
  assert.deepEqual(after.deprecated, { retires_on: "2027-03-31", evidence: "The spec says so.", replaced_by: [{ operation: "fabric/229" }] });
  assert.deepEqual(Object.keys(after.deprecated), ["retires_on", "evidence", "replaced_by"]);
  scenario.commit();
  assert.deepEqual(scenario.apply({ operations: [entry] }).files, []);
});

test("replaces the marker an earlier run wrote when the request changes", (t) => {
  const scenario = widgetScenario();
  t.after(scenario.remove);
  scenario.apply({ operations: [entry] });
  scenario.commit();
  const result = scenario.apply({ operations: [{ ...entry, date: null, basis: "The page says so, read again." }] });
  assert.deepEqual(result.files, ["fabric/228/evidence.md", "fabric/228/what-it-does.md", "index.json"]);
  assert.deepEqual(indexEntry(scenario).deprecated, { retires_on: null, evidence: "The page says so, read again.", replaced_by: [{ operation: "fabric/229" }] });
});

test("refuses a date that does not exist instead of rolling it over", (t) => {
  const scenario = widgetScenario();
  t.after(scenario.remove);
  assert.throws(() => scenario.apply({ operations: [{ ...entry, date: "2027-02-30" }] }), /date: "2027-02-30" must be null or a real calendar date/);
  assert.throws(() => scenario.apply({ operations: [{ ...entry, date: "31 March 2027" }] }), /date: "31 March 2027" must be null/);
  scenario.apply({ operations: [{ ...entry, date: "2028-02-29" }] });
  assert.deepEqual(limitations(scenario), ["Deprecated: Microsoft marks this operation as deprecated, to be retired on February 29, 2028. Use fabric/229 (`Widgets_GetWidget`) instead."]);
  assert.equal(indexEntry(scenario).deprecated.retires_on, "2028-02-29");
});

test("refuses an empty replacement list unless the request states there is none and why, and then says so", (t) => {
  const scenario = widgetScenario();
  t.after(scenario.remove);
  assert.throws(() => scenario.apply({ operations: [{ ...entry, replacedBy: [] }] }), /replacedBy: must be a non-empty array/);
  assert.throws(() => scenario.apply({ operations: [{ ...entry, noReplacement: true, noReplacementReason: "None." }] }), /replacedBy: must be empty when noReplacement is true/);
  assert.throws(() => scenario.apply({ operations: [{ ...entry, replacedBy: [], noReplacement: true }] }), /noReplacementReason: is required when noReplacement is true/);
  assert.throws(() => scenario.apply({ operations: [{ ...entry, noReplacementReason: "None." }] }), /noReplacementReason: is allowed only when noReplacement is true/);
  scenario.apply({ operations: [{ ...entry, date: null, replacedBy: [], noReplacement: true, noReplacementReason: "Microsoft names no successor." }] });
  assert.deepEqual(limitations(scenario), ["Deprecated: Microsoft marks this operation as deprecated and states no retirement date. There is no replacement operation."]);
  assert.deepEqual(indexEntry(scenario).deprecated, { retires_on: null, evidence: "The spec says so.", no_replacement: { reason: "Microsoft names no successor." } });
});

test("refuses a deprecation without its basis or sources, naming the field", (t) => {
  const scenario = widgetScenario();
  t.after(scenario.remove);
  const withoutSources = Object.fromEntries(Object.entries(entry).filter(([key]) => key !== "sources"));
  assert.throws(() => scenario.apply({ operations: [withoutSources] }), /operations\[0\] \(fabric\/228\) sources: is required for deprecate/);
  assert.throws(() => scenario.apply({ operations: [{ ...entry, sources: [] }] }), /sources: must be a non-empty array of citations/);
  assert.throws(() => scenario.apply({ operations: [{ ...entry, basis: " " }] }), /basis: must be non-empty prose/);
  assert.equal(scenario.status(), "");
});

test("lists several replacements with the configured separators, keeping when each applies in the index", (t) => {
  const scenario = widgetScenario({ versions: [upstreamSwagger(), upstreamSwagger({ withNew: true })] });
  t.after(scenario.remove);
  scenario.useCommit(1);
  assert.equal(scenario.apply({ source: SOURCE, commit: scenario.upstream.commits[1], operations: [{ action: "add", plane: "fabric", id: "230", spec: SPEC, label: "delete", upstream: DELETE }] }).applied, true);
  scenario.commit();
  scenario.apply({ operations: [{ ...entry, replacedBy: [{ operation: "fabric/229", when: "reading one widget" }, "fabric/230"] }] });
  assert.match(limitations(scenario)[0], /Use fabric\/229 \(`Widgets_GetWidget`\) or fabric\/230 \(`Widgets_DeleteWidget`\) instead\.$/);
  assert.deepEqual(indexEntry(scenario).deprecated.replaced_by, [{ operation: "fabric/229", when: "reading one widget" }, { operation: "fabric/230" }]);
});

test("refuses a malformed replacement object and a replacement that is retired", (t) => {
  const scenario = widgetScenario();
  t.after(scenario.remove);
  assert.throws(() => scenario.apply({ operations: [{ ...entry, replacedBy: [{ operation: "fabric/229", since: "2027" }] }] }), /replacedBy\[0\]\.since: is not a key of a replacement/);
  assert.throws(() => scenario.apply({ operations: [{ ...entry, replacedBy: [{ operation: "fabric/229", when: " " }] }] }), /replacedBy\[0\]\.when: is required and must be non-empty text/);
  assert.throws(() => scenario.apply({ operations: [{ ...entry, replacedBy: [{ operation: "fabric/228" }] }] }), /replacedBy: names the deprecated operation itself/);
  write(scenario.root, "fabric/229/operation-contract/operation-contract-value-source.json", { members: [] });
  scenario.commit();
  const retire = { action: "retire", plane: "fabric", id: "229", removed_on: null, evidence: "Gone.", no_replacement: { reason: "None." } };
  assert.throws(() => scenario.apply({ operations: [retire, entry] }), /\(fabric\/228\) replacedBy\[0\]: fabric\/229 is retired/);
  scenario.apply({ operations: [retire] });
  scenario.commit();
  assert.throws(() => scenario.apply({ operations: [entry] }), /replacedBy\[0\]: fabric\/229 is retired/);
  assert.equal(scenario.status(), "");
});

test("keeps the marker when a refresh rewrites the index entry", (t) => {
  const scenario = widgetScenario();
  t.after(scenario.remove);
  scenario.apply({ operations: [entry] });
  scenario.commit();
  const marker = indexEntry(scenario).deprecated;
  scenario.useCommit(1);
  const result = scenario.apply({ source: SOURCE, commit: scenario.upstream.commits[1], operations: [{ action: "refresh", plane: "fabric", id: "228", upstream: LIST }, { action: "refresh", plane: "fabric", id: "229", upstream: GET }] });
  assert.equal(result.applied, true, JSON.stringify(result));
  const after = indexEntry(scenario);
  assert.deepEqual(Object.keys(after), ["path", "last_updated", "deprecated"]);
  assert.deepEqual(after.deprecated, marker);
});

test("drops the marker when the operation is retired", (t) => {
  const scenario = widgetScenario();
  t.after(scenario.remove);
  scenario.apply({ operations: [entry] });
  write(scenario.root, "fabric/228/operation-contract/operation-contract-value-source.json", { members: [] });
  scenario.commit();
  scenario.apply({ operations: [{ action: "retire", plane: "fabric", id: "228", removed_on: null, evidence: "Gone.", replaced_by: [{ operation: "fabric/229" }] }] });
  assert.deepEqual(Object.keys(indexEntry(scenario)), ["path", "last_updated", "retired"]);
});

test("refuses to deprecate an operation whose card lacks the section", (t) => {
  const scenario = widgetScenario();
  t.after(scenario.remove);
  const card = "fabric/228/what-it-does.md";
  writeFileSync(scenario.file(card), scenario.text(card).replace("## Limitations", "## Notes"));
  scenario.commit();
  assert.throws(() => scenario.apply({ operations: [{ ...entry, date: null }] }), /no ## Limitations/);
  assert.equal(scenario.status(), "");
});
