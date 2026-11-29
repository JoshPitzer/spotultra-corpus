import assert from "node:assert/strict";
import { writeFileSync } from "node:fs";
import { test } from "node:test";
import { upstreamSwagger } from "./support/fixture.mjs";
import { DELETE, SOURCE, SPEC, widgetScenario } from "./support/scenario.mjs";

const entry = { action: "deprecate", plane: "fabric", id: "228", date: "2027-03-31", replacedBy: ["fabric/229"], basis: "The spec says so.", sources: ["widget/swagger.json"] };

function limitations(scenario) {
  return scenario.text("fabric/228/what-it-does.md").split("\n").filter((line) => line.startsWith("Deprecated:"));
}

test("marks an operation deprecated in its cards, idempotently", (t) => {
  const scenario = widgetScenario();
  t.after(scenario.remove);
  scenario.apply({ operations: [entry] });
  assert.match(scenario.text("fabric/228/what-it-does.md"), /Deprecated: Microsoft marks this operation as deprecated, to be retired on March 31, 2027\. Use fabric\/229 \(`Widgets_GetWidget`\) instead\.\n$/);
  assert.match(scenario.text("fabric/228/evidence.md"), /## Deprecation\n\nThe spec says so\.\n\n- widget\/swagger\.json\n$/);
  scenario.commit();
  assert.deepEqual(scenario.apply({ operations: [entry] }).files, []);
});

test("refuses a date that does not exist instead of rolling it over", (t) => {
  const scenario = widgetScenario();
  t.after(scenario.remove);
  assert.throws(() => scenario.apply({ operations: [{ ...entry, date: "2027-02-30" }] }), /date: "2027-02-30" must be null or a real calendar date/);
  assert.throws(() => scenario.apply({ operations: [{ ...entry, date: "31 March 2027" }] }), /date: "31 March 2027" must be null/);
  scenario.apply({ operations: [{ ...entry, date: "2028-02-29" }] });
  assert.deepEqual(limitations(scenario), ["Deprecated: Microsoft marks this operation as deprecated, to be retired on February 29, 2028. Use fabric/229 (`Widgets_GetWidget`) instead."]);
});

test("refuses an empty replacement list unless the request states there is none, and then says so", (t) => {
  const scenario = widgetScenario();
  t.after(scenario.remove);
  assert.throws(() => scenario.apply({ operations: [{ ...entry, replacedBy: [] }] }), /replacedBy: must be a non-empty array/);
  assert.throws(() => scenario.apply({ operations: [{ ...entry, noReplacement: true }] }), /replacedBy: must be empty when noReplacement is true/);
  scenario.apply({ operations: [{ ...entry, date: null, replacedBy: [], noReplacement: true }] });
  assert.deepEqual(limitations(scenario), ["Deprecated: Microsoft marks this operation as deprecated and states no retirement date. There is no replacement operation."]);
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

test("lists several replacements with the configured separators", (t) => {
  const scenario = widgetScenario({ versions: [upstreamSwagger(), upstreamSwagger({ withNew: true })] });
  t.after(scenario.remove);
  scenario.useCommit(1);
  assert.equal(scenario.apply({ source: SOURCE, commit: scenario.upstream.commits[1], operations: [{ action: "add", plane: "fabric", id: "230", spec: SPEC, label: "delete", upstream: DELETE }] }).applied, true);
  scenario.commit();
  scenario.apply({ operations: [{ ...entry, replacedBy: ["fabric/229", "fabric/230"] }] });
  assert.match(limitations(scenario)[0], /Use fabric\/229 \(`Widgets_GetWidget`\) or fabric\/230 \(`Widgets_DeleteWidget`\) instead\.$/);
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
