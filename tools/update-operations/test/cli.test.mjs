import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { request } from "./support/corpus.mjs";
import { LIST, SOURCE, widgetScenario } from "./support/scenario.mjs";

const ENTRY = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "update.mjs");

function run(...args) {
  const result = spawnSync(process.execPath, [ENTRY, ...args], { encoding: "utf8" });
  return { status: result.status, stdout: result.stdout, stderr: result.stderr, json: result.stdout ? JSON.parse(result.stdout) : null };
}

test("allocates the next unused ids, past reserved ones", (t) => {
  const scenario = widgetScenario({ seeded: false });
  t.after(scenario.remove);
  const first = run("allocate", "--plane", "fabric", "--corpus", scenario.root);
  assert.equal(first.status, 0);
  assert.deepEqual(first.json, { plane: "fabric", ids: ["228"] });
  assert.deepEqual(run("allocate", "--plane", "fabric", "--count", "3", "--corpus", scenario.root).json.ids, ["228", "229", "230"]);
});

test("refuses a count that is not a whole number in range, and an unknown plane", (t) => {
  const scenario = widgetScenario({ seeded: false });
  t.after(scenario.remove);
  for (const count of ["0", "-1", "two", "1.5", "1001"]) {
    const result = run("allocate", "--plane", "fabric", `--count=${count}`, "--corpus", scenario.root);
    assert.equal(result.status, 2);
    assert.match(result.stderr, /--count must be a whole number from 1 to 1000/);
  }
  assert.match(run("allocate", "--plane", "nowhere", "--corpus", scenario.root).stderr, /Unknown plane nowhere/);
});

test("lists scaffolded cards and exits 1 while any remain, 0 when none do", (t) => {
  const seeded = widgetScenario();
  const empty = widgetScenario({ seeded: false });
  t.after(() => [seeded, empty].forEach((scenario) => scenario.remove()));
  const pending = run("pending", "--corpus", seeded.root);
  assert.equal(pending.status, 1);
  assert.deepEqual(pending.json.pending, ["fabric/228/what-it-does.md", "fabric/228/when-to-use.md", "fabric/228/use-cases.md", "fabric/228/search-terms.md", "fabric/228/disambiguation.md", "fabric/229/what-it-does.md", "fabric/229/when-to-use.md", "fabric/229/use-cases.md", "fabric/229/search-terms.md", "fabric/229/disambiguation.md"]);
  const none = run("pending", "--corpus", empty.root);
  assert.equal(none.status, 0);
  assert.deepEqual(none.json, { pending: [] });
});

test("exits 1 when apply writes nothing, 2 on an error and 0 when it applies", (t) => {
  const scenario = widgetScenario();
  t.after(scenario.remove);
  scenario.useCommit(1);
  const narrow = request(scenario.work, "narrow.json", { source: SOURCE, commit: scenario.upstream.commits[1], operations: [{ action: "refresh", plane: "fabric", id: "228", upstream: LIST }] });
  const refused = run("apply", "--request", narrow, "--cache", scenario.cache, "--corpus", scenario.root);
  assert.equal(refused.status, 1);
  assert.equal(refused.json.applied, false);
  const invalid = request(scenario.work, "invalid.json", { operations: [{ action: "remove", plane: "fabric", id: "228" }] });
  const error = run("apply", "--request", invalid, "--corpus", scenario.root);
  assert.equal(error.status, 2);
  assert.match(error.stderr, /^update-operations: .*invalid\.json is not a valid request:\n- operations\[0\] \(fabric\/228\) action: "remove" is not one of/);
  const deprecation = request(scenario.work, "deprecate.json", { operations: [{ action: "deprecate", plane: "fabric", id: "228", date: null, replacedBy: ["fabric/229"], basis: "Read in the spec.", sources: ["widget/swagger.json"] }] });
  const applied = run("apply", "--request", deprecation, "--corpus", scenario.root);
  assert.equal(applied.status, 0);
  assert.deepEqual(applied.json.files, ["fabric/228/evidence.md", "fabric/228/what-it-does.md", "index.json"]);
});

test("prints the usage for an unknown command and refuses unknown options", () => {
  const unknown = run("remove");
  assert.equal(unknown.status, 2);
  assert.match(unknown.stderr, /Usage: update\.mjs <apply\|allocate\|plan\|pending\|regenerate>/);
  assert.equal(run("pending", "--everything").status, 2);
});
