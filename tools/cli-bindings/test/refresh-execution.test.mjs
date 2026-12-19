import assert from "node:assert/strict";
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import test from "node:test";
import { loadConfig, repositoryRoot } from "../../update-operations/lib/config.mjs";
import { generateContract } from "../../update-operations/lib/contract/generate.mjs";
import { findOperation } from "../../update-operations/lib/spec/authoring.mjs";
import { checkRefreshExecution } from "../refresh-execution.mjs";

const read = name => JSON.parse(readFileSync(join(repositoryRoot, name)));
const { corpus, authoring, contract: rules } = loadConfig();
const index = read(corpus.index).ids["power-bi"];
const file = id => join("power-bi", String(id), corpus.contract);
const source = id => join("power-bi", String(id), corpus.valueSource);
const find = (spec, id) => findOperation(spec, "PowerBI", String(id), authoring.operationKeys);
const roles = [[164, 93, "model"], [184, 111, "start"], [183, 110, "history"]];

test("refresh declarations regenerate from the six operations with one workspace owner per role", () => {
  assert.deepEqual(checkRefreshExecution().refreshOperations, ["power-bi/184", "power-bi/111"]);
  for (const [owner, personal, role] of roles) {
    assert.equal(read(file(owner)).refresh.role, role);
    assert.deepEqual(read(file(personal)).refresh, { role, from: { plane: "PowerBI", spotultra_id: String(owner) } });
    for (const id of [owner, personal]) {
      const contract = read(file(id));
      const spec = read(index[id].path);
      const { operation, method } = find(spec, id);
      const generated = generateContract({ definitions: spec.definitions, operation, method, plane: "PowerBI", id: String(id), executionIdentity: contract.execution_identity, rules });
      assert.deepEqual(generated.refresh, contract.refresh);
    }
  }
});

test("both variants support the refresh request and observed numeric history ID", () => {
  const start = read(file(184)).refresh;
  const history = read(file(183)).refresh;
  assert.deepEqual(start.request, { notify: "NoNotification", full: { type: "Full", apply_policy: false, table: "table" } });
  assert.deepEqual(history.correlation, { case_sensitive: false, without_request_id: "unique_newer_id", plain_types: ["ViaApi"], full_types: ["ViaEnhancedApi"] });
  assert.deepEqual(history.history_completion, { state_path: "status", pending_values: ["Unknown"], additional_failed_values: ["Disabled"] });
  assert.deepEqual(read(file(164)).refresh, { role: "model", member: "isRefreshable", value: false });
  assert.deepEqual(start.not_refreshable, { status: "NotRefreshable", refused_status: 415 });
  assert.equal(start.daily_refresh_limit_status, 429);
  assert.equal(read(index[183].path).definitions.Refresh.properties.id.type, "integer");
  for (const id of [110, 183]) {
    const rows = read(file(id)).response.variants[0].members.find(m => m.name === history.history.collection).items;
    assert.deepEqual(rows.members.find(m => m.name === history.history.id), { name: "id", type: "integer", always_present: false });
  }
});

function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), "cli-refresh-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const copy = name => {
    mkdirSync(dirname(join(root, name)), { recursive: true });
    copyFileSync(join(repositoryRoot, name), join(root, name));
  };
  const ids = [164, 93, 184, 111, 183, 110, 113, 186];
  for (const path of [corpus.index, corpus.cliBindings, index[164].path, index[183].path, ...ids.map(file),
    source(110), source(183), ...[158, 160, 164, 243].map(id => join(corpus.enumDirectory, String(id), corpus.enumFiles.definition))]) copy(path);
  assert.equal(checkRefreshExecution(root).refreshOperations.length, 2);
  return (name, change, mirrorId) => {
    const value = read(name);
    change(value);
    writeFileSync(join(root, name), JSON.stringify(value));
    if (mirrorId) {
      const spec = read(index[mirrorId].path);
      find(spec, mirrorId).operation["x-spotultra-refresh"] = value.refresh;
      writeFileSync(join(root, index[mirrorId].path), JSON.stringify(spec));
    }
    assert.throws(() => checkRefreshExecution(root), /refresh/iu, String(change));
    copy(name);
    if (mirrorId) copy(index[mirrorId].path);
  };
}

test("invalid owners and references fail even when the authoring spec agrees", t => {
  const reject = fixture(t);
  for (const [id, change] of [
    [184, p => { p.request.notify = "Unknown"; }],
    [184, p => { p.request.full.type = "Other"; }],
    [184, p => { p.request.full.table = "missing"; }],
    [184, p => { p.request.full.apply_policy = 1; }],
    [183, p => { p.history.top = 0; }],
    [183, p => { p.history.id = "startTime"; }],
    [183, p => { p.history.request_id = "missing"; }],
    [183, p => { p.history_completion.pending_values = ["Completed"]; }],
    [183, p => { p.history_completion.additional_failed_values = ["Cancelled"]; }],
    [183, p => { p.correlation.plain_types = ["Absent"]; }],
    [183, p => { p.correlation.without_request_id = "first"; }],
    [183, p => { p.correlation.case_sensitive = 1; }],
    [164, p => { p.member = "name"; }],
    [184, p => { p.daily_refresh_limit_status = p.not_refreshable.refused_status; }],
    [183, p => { p.error_code_members = [["__proto__"]]; }],
    [184, p => { p.request_id_headers = ["other"]; }],
    [93, p => { p.from.spotultra_id = "93"; }],
    [111, p => { p.from.spotultra_id = "183"; }],
    [110, p => { p.from.plane = "Fabric"; }],
    [110, p => { p.history = {}; }],
    [93, p => { p.role = "start"; }],
    [164, p => { p.from = { plane: "PowerBI", spotultra_id: "93" }; }],
  ]) reject(file(id), contract => change(contract.refresh), id);
});

test("source drift, missing list columns and cross-scope or stale execution details fail publication", t => {
  const reject = fixture(t);
  const tracking = contract => contract.response.variants.find(v => v.status === 202).lifecycle.read;
  for (const id of [110, 183]) {
    reject(file(id), contract => { delete contract.refresh; });
    reject(source(id), data => { data.lists[0].show.shift(); });
    reject(source(id), data => { data.lists[0].records = "response:other[]"; });
  }
  for (const [start, detail, other] of [[184, 186, 113], [111, 113, 186]]) {
    reject(file(start), contract => { tracking(contract).spotultra_id = String(other); });
    reject(file(start), contract => { tracking(contract).bindings[0].to = "path:other"; });
    reject(file(detail), contract => { tracking(contract).completion.failed_values.pop(); });
    reject(file(detail), contract => { tracking(contract).spotultra_id = String(other); });
    reject(file(detail), contract => { contract.path += "/wrong"; });
  }
});
