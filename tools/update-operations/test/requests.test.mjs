import assert from "node:assert/strict";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { applyRequest } from "../lib/commands/apply.mjs";
import { writeRequest } from "../lib/commands/write-request.mjs";
import { repositoryRoot } from "../lib/config.mjs";
import { validateRequest } from "../lib/request/validate.mjs";
import { config, temporary } from "./support/fixture.mjs";
import { DELETE, GET, PROVENANCE, SOURCE, SPEC, widgetScenario } from "./support/scenario.mjs";

const COMMIT = "a".repeat(40);
const index = { ids: { fabric: { 228: { path: SPEC }, 229: { path: SPEC } }, "power-bi": { 5: { path: "tools/sources/authoring/x/actions/y.json" } } } };
const options = { cache: "/cache" };
const deprecation = { action: "deprecate", plane: "fabric", id: "228", date: "2027-03-31", replacedBy: ["fabric/229"], basis: "The spec says so.", sources: ["widget/swagger.json"] };
const add = { action: "add", plane: "fabric", id: "230", spec: SPEC, label: "delete", upstream: DELETE };

function validate(request, extra = {}) {
  return validateRequest({ request, file: "request.json", index, config, options: { ...options, ...extra } });
}

function refused(request, pattern, extra) {
  assert.throws(() => validate(request, extra), (error) => {
    assert.match(error.message, /^request\.json is not a valid request:\n/);
    assert.match(error.message, pattern);
    return true;
  });
}

test("accepts each supported action with its fields", () => {
  const request = {
    source: SOURCE,
    commit: COMMIT,
    operations: [
      { action: "refresh", plane: "fabric", id: "229", upstream: GET },
      add,
      { action: "derive", plane: "fabric", id: "228", since: COMMIT, provenance: PROVENANCE },
      deprecation,
    ],
  };
  assert.equal(validate(request), request);
});

test("refuses an add for an id that exists or is reserved, and any action outside the supported set", () => {
  refused({ source: SOURCE, commit: COMMIT, operations: [{ ...add, id: "228" }] }, /operations\[0\] \(fabric\/228\) id: fabric\/228 is already in index\.json/);
  refused({ source: SOURCE, commit: COMMIT, operations: [{ ...add, id: "227" }] }, /id: fabric\/227 is reserved: its id is never used/);
  refused({ operations: [{ ...add, action: "frobnicate" }] }, /operations\[0\] \(fabric\/230\) action: "frobnicate" is not one of refresh, add, derive, deprecate/);
  refused({ operations: [{ ...add, action: "constructor" }] }, /action: "constructor" is not one of/);
});

test("refuses refresh, derive with since, and deprecate of an operation not in the index", () => {
  refused({ source: SOURCE, commit: COMMIT, operations: [{ action: "refresh", plane: "fabric", id: "300", upstream: GET }] }, /id: fabric\/300 is not in index\.json; refresh changes an existing operation/);
  refused({ operations: [{ ...deprecation, id: "300" }] }, /id: fabric\/300 is not in index\.json; deprecate changes an existing operation/);
  refused({ operations: [{ action: "derive", plane: "fabric", id: "300", provenance: PROVENANCE }] }, /spec: is required for an operation not in index\.json/);
  refused({ operations: [{ action: "derive", plane: "fabric", id: "300", spec: SPEC, since: COMMIT, provenance: PROVENANCE }] }, /since: applies only to an operation already in the corpus/);
});

test("accepts a derive that adds a hand-written operation to the corpus", () => {
  assert.doesNotThrow(() => validate({ operations: [{ action: "derive", plane: "fabric", id: "300", spec: SPEC, provenance: PROVENANCE }] }));
});

test("refuses a spec outside the authoring root or a spec that is not the operation's own", () => {
  for (const spec of ["../escaped/actions/x.json", "tools/sources/live-tests/x/actions/x.json", "tools/sources/authoring/../../../x/actions/x.json", "tools/sources/authoring/widgets/x.json", "tools/sources/authoring/Widgets/actions/x.json"]) {
    refused({ source: SOURCE, commit: COMMIT, operations: [{ ...add, spec }] }, /spec: .* must be tools\/sources\/authoring\/<family>\/actions\/<name>\.json/);
  }
  refused({ source: SOURCE, commit: COMMIT, operations: [{ action: "refresh", plane: "fabric", id: "229", spec: "tools/sources/authoring/other/actions/x.json", upstream: GET }] }, /spec: tools\/sources\/authoring\/other\/actions\/x\.json is not tools\/sources\/authoring\/widgets\/actions\/widget\.json/);
});

test("refuses ids, planes and replacements that are not corpus names", () => {
  refused({ operations: [{ ...deprecation, id: "../../x" }] }, /id: "\.\.\/\.\.\/x" must be a string matching/);
  refused({ operations: [{ ...deprecation, id: 228 }] }, /id: 228 must be a string matching/);
  refused({ operations: [{ ...deprecation, plane: "../fabric" }] }, /plane: "\.\.\/fabric" is not one of fabric, kusto, microsoft-graph, onelake, power-bi/);
  refused({ operations: [{ ...deprecation, replacedBy: ["../../etc"] }] }, /replacedBy\[0\]: "\.\.\/\.\.\/etc" is not of the form <plane>\/<id>/);
  refused({ operations: [{ ...deprecation, replacedBy: ["fabric/999"] }] }, /replacedBy\[0\]: fabric\/999 is not in index\.json/);
  refused({ operations: [{ ...deprecation, replacedBy: ["fabric/228"] }] }, /replacedBy: names the deprecated operation itself/);
});

test("names the file, the entry and the field of every missing or malformed value", () => {
  refused({ source: SOURCE }, /- request operations: must be a non-empty array/);
  refused({ operations: [{ action: "refresh", plane: "fabric", id: "229", upstream: GET }] }, /- request source: is required: operations\[0\] \(fabric\/229\) read an upstream source/);
  refused({ source: SOURCE, commit: "abc", operations: [{ action: "refresh", plane: "fabric", id: "229" }] }, /operations\[0\] \(fabric\/229\) upstream: is required for refresh[\s\S]*request commit: must be the full 40-character/);
  refused({ source: "nowhere", commit: COMMIT, operations: [add] }, /request source: "nowhere" is not a swagger source/);
  refused({ source: SOURCE, commit: COMMIT, operations: [{ ...add, plane: "power-bi" }] }, /plane: power-bi is not the plane of fabric-rest-api-specs \(fabric\)/);
  refused({ source: SOURCE, commit: COMMIT, operations: [add] }, /request source: is set, so --cache is required/, { cache: undefined });
  refused({ operations: [{ action: "derive", plane: "fabric", id: "228", provenance: { ...PROVENANCE, url: "" } }] }, /provenance\.url: is required and must be non-empty text/);
  refused({ operations: [{ action: "derive", plane: "fabric", id: "228", provenance: { ...PROVENANCE, committed: "yesterday" } }] }, /provenance\.committed: "yesterday" must be an ISO 8601 timestamp/);
  refused({ pin: ["fabric/999"], operations: [deprecation] }, /request pin\[0\]: fabric\/999 is not in index\.json/);
  refused({ operations: ["refresh"] }, /operations\[0\]: must be an object/);
  refused({ operations: [{ action: "derive", plane: "fabric", id: "300", spec: SPEC, capability: "widgets/widget\nis_write: false", provenance: PROVENANCE }] }, /capability: "widgets\/widget\\nis_write: false" must be <family>\/<file>\/<label>/);
  assert.doesNotThrow(() => validate({ operations: [{ action: "derive", plane: "fabric", id: "300", spec: SPEC, capability: "widgets/widget/list", provenance: PROVENANCE }] }));
});

test("requires a full commit id for since, so it can never be read as a git option", () => {
  refused({ operations: [{ action: "derive", plane: "fabric", id: "228", since: "--output=/tmp/x", provenance: PROVENANCE }] }, /since: must be a full 40-character commit id/);
  refused({ operations: [{ action: "derive", plane: "fabric", id: "228", since: "HEAD~1", provenance: PROVENANCE }] }, /since: must be a full 40-character commit id/);
});

test("refuses a pin that is also changed by the request, and two changes to one operation", () => {
  refused({ pin: ["fabric/228"], operations: [{ action: "derive", plane: "fabric", id: "228", provenance: PROVENANCE }] }, /request pin\[0\]: fabric\/228 is also named in operations/);
  assert.doesNotThrow(() => validate({ pin: ["fabric/228"], operations: [deprecation] }));
  refused({ operations: [{ action: "derive", plane: "fabric", id: "228", provenance: PROVENANCE }, { action: "derive", plane: "fabric", id: "228", provenance: PROVENANCE }] }, /operations\[1\] \(fabric\/228\) id: fabric\/228 is already named by operations\[0\]/);
  assert.doesNotThrow(() => validate({ operations: [{ action: "derive", plane: "fabric", id: "228", provenance: PROVENANCE }, deprecation] }));
});

test("refuses --base-cache for a request planned without a base, and a base without --base-cache", () => {
  refused({ source: SOURCE, commit: COMMIT, operations: [add] }, /request base: is absent: the request was planned without a base, so --base-cache must not be given/, { baseCache: "/base" });
  refused({ source: SOURCE, commit: COMMIT, base: COMMIT, operations: [add] }, /request base: was planned with base a{40}; pass --base-cache/);
  assert.doesNotThrow(() => validate({ source: SOURCE, commit: COMMIT, base: COMMIT, operations: [add] }, { baseCache: "/base" }));
});

test("writes nothing for a refused request, even one that names a path outside the corpus", (t) => {
  const scenario = widgetScenario();
  t.after(scenario.remove);
  scenario.useCommit(1);
  const commit = scenario.upstream.commits[1];
  const outside = `${path.basename(scenario.root)}-outside`;
  assert.throws(() => scenario.apply({ source: SOURCE, commit, operations: [{ ...add, spec: `../${outside}/actions/x.json` }] }), /must be tools\/sources\/authoring/);
  assert.throws(() => scenario.apply({ source: SOURCE, commit, operations: [{ ...add, id: "228" }] }), /already in index\.json/);
  assert.throws(() => scenario.apply({ source: SOURCE, commit, operations: [{ ...add, id: "../../x" }] }), /must be a string matching/);
  assert.equal(existsSync(path.join(scenario.root, "..", outside)), false);
  assert.equal(scenario.status(), "");
});

test("names the request file when it is not valid JSON", (t) => {
  const scenario = widgetScenario({ seeded: false });
  t.after(scenario.remove);
  const file = path.join(scenario.work, "broken.json");
  writeFileSync(file, "{");
  assert.throws(() => applyRequest({ root: scenario.root, requestFile: file, config }), new RegExp(`${file.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")} is not valid JSON`));
});

test("a request is a record written outside the repository, never inside it", (t) => {
  const outside = temporary("update-operations-request-out-");
  t.after(outside.remove);
  const request = { operations: [deprecation] };
  const file = path.join(outside.directory, "records", "request.json");
  assert.deepEqual(writeRequest(request, file, config), { written: file, operations: 1 });
  assert.deepEqual(JSON.parse(readFileSync(file, "utf8")), request);
  const inside = path.join(repositoryRoot, "tools", "update-operations", "request.json");
  assert.throws(() => writeRequest(request, inside, config), /written outside this repository/);
  assert.equal(existsSync(inside), false);
});
