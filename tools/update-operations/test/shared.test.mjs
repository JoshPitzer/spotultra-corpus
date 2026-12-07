import assert from "node:assert/strict";
import { writeFileSync } from "node:fs";
import { test } from "node:test";
import { upstreamSwagger } from "./support/fixture.mjs";
import { GET, LIST, SOURCE, SPEC, widgetScenario } from "./support/scenario.mjs";

function withoutDisplayName() {
  const version = upstreamSwagger();
  delete version.definitions.definitions.Widget.properties.displayName;
  return version;
}

function withState(value) {
  const version = upstreamSwagger();
  version.definitions.definitions.WidgetState.enum.push(value);
  return version;
}

function annotate(scenario, key, value) {
  const spec = scenario.json(SPEC);
  spec.definitions["widget.Widget"].properties.displayName[key] = value;
  writeFileSync(scenario.file(SPEC), `${JSON.stringify(spec, null, 2)}\n`);
  scenario.commit();
}

function refreshBoth(scenario) {
  return { source: SOURCE, commit: scenario.upstream.commits[1], operations: [{ action: "refresh", plane: "fabric", id: "228", upstream: LIST }, { action: "refresh", plane: "fabric", id: "229", upstream: GET }] };
}

test("writes nothing when a behaviour-driving annotation on a definition would be lost", (t) => {
  const scenario = widgetScenario({ versions: [upstreamSwagger(), withoutDisplayName()] });
  t.after(scenario.remove);
  annotate(scenario, "x-spotultra-name-semantics", "display_name");
  scenario.useCommit(1);
  const result = scenario.apply(refreshBoth(scenario));
  assert.equal(result.applied, false);
  assert.deepEqual(result.lostAnnotations, [{ operation: "fabric/228", at: "definitions.widget.Widget", pointer: "properties/displayName", key: "x-spotultra-name-semantics", value: "display_name" }]);
  assert.equal(scenario.status(), "");
});

test("applies and reports an annotation that drives nothing when it is lost", (t) => {
  const scenario = widgetScenario({ versions: [upstreamSwagger(), withoutDisplayName()] });
  t.after(scenario.remove);
  annotate(scenario, "x-spotultra-dynamic-scalar", true);
  scenario.useCommit(1);
  const result = scenario.apply(refreshBoth(scenario));
  assert.equal(result.applied, true);
  assert.deepEqual(result.operations[0].lostAnnotations.map((annotation) => annotation.key), ["x-spotultra-dynamic-scalar"]);
});

test("refuses to extend a shared enum used by an operation the request does not name", (t) => {
  const scenario = widgetScenario({ versions: [upstreamSwagger(), withState("Deleted")] });
  t.after(scenario.remove);
  scenario.useCommit(1);
  const request = { source: SOURCE, commit: scenario.upstream.commits[1], pin: ["fabric/228"], operations: [{ action: "refresh", plane: "fabric", id: "229", upstream: GET }] };
  const result = scenario.apply(request);
  assert.equal(result.applied, false);
  assert.deepEqual(result.untouchedChanges, [{ operation: "fabric/228", enum: 1, added: ["Deleted"] }]);
  assert.equal(scenario.status(), "");
  const allowed = scenario.apply({ ...request, affected: ["fabric/228"] });
  assert.equal(allowed.applied, true);
  assert.deepEqual(scenario.json("enum/1/enum.json").values, ["Active", "Deleted", "Inactive"]);
});

test("reports an unnamed operation whose shared definition gains enum values", (t) => {
  const scenario = widgetScenario({ versions: [upstreamSwagger(), withState("Deleted")] });
  t.after(scenario.remove);
  scenario.useCommit(1);
  const result = scenario.apply({ source: SOURCE, commit: scenario.upstream.commits[1], operations: [{ action: "refresh", plane: "fabric", id: "229", upstream: GET }] });
  assert.equal(result.applied, false);
  assert.deepEqual(result.untouchedChanges.map((change) => [change.operation, change.differences ?? change.added]), [["fabric/228", [".response.variants[200].members[value].items.members[state].enum.values[+\"Deleted\"]"]], ["fabric/228", ["Deleted"]]]);
  assert.equal(scenario.apply(refreshBoth(scenario)).applied, true);
});

function deprecateInactive(scenario) {
  const definition = scenario.json("enum/1/enum.json");
  definition.values = definition.values.filter((value) => value !== "Inactive");
  definition.deprecated_values = [{ value: "Inactive", reason: "Microsoft says this state will be deprecated.", replacement: "Active" }];
  writeFileSync(scenario.file("enum/1/enum.json"), `${JSON.stringify(definition, null, 2)}\n`);
  writeFileSync(scenario.file("enum/index-enum.md"), scenario.text("enum/index-enum.md").replace(/^(\| 1 \|[^|]*\|[^|]*\|[^|]*\|) 2 \|/m, "$1 1 |"));
  scenario.commit();
  return definition;
}

test("leaves a deprecated value the spec still lists out of the enum's values", (t) => {
  const scenario = widgetScenario({ versions: [upstreamSwagger(), withState("Deleted")] });
  t.after(scenario.remove);
  const deprecated = deprecateInactive(scenario);
  const unchanged = { source: SOURCE, commit: scenario.upstream.commits[0], operations: [{ action: "refresh", plane: "fabric", id: "229", upstream: GET }] };
  const quiet = scenario.apply(unchanged);
  assert.equal(quiet.applied, true);
  assert.equal(quiet.untouchedChanges, undefined);
  assert.deepEqual(quiet.operations[0].enumActions, []);
  assert.equal(scenario.status(), "");
  scenario.useCommit(1);
  const first = scenario.apply(refreshBoth(scenario));
  assert.equal(first.applied, true);
  assert.deepEqual(scenario.json("enum/1/enum.json"), { ...deprecated, values: ["Active", "Deleted"] });
  scenario.commit();
  scenario.apply(refreshBoth(scenario));
  assert.equal(scenario.status(), "");
});
