import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { repositoryRoot } from "../../update-operations/lib/config.mjs";
import { checkRefreshExecution } from "../refresh-execution.mjs";

const read = name => JSON.parse(readFileSync(join(repositoryRoot, name)));
const policy = read("power-bi-refresh-execution.json");

test("workspace and personal refresh contracts support the CLI policy and the observed history ID", () => {
  assert.deepEqual(checkRefreshExecution().refreshOperations, ["power-bi/184", "power-bi/111"]);
  assert.deepEqual(policy.request, { notify: "NoNotification", full: { type: "Full", apply_policy: false, table: "table" } });
  assert.deepEqual(policy.correlation, { case_sensitive: false, without_request_id: "unique_newer_id", plain_types: ["ViaApi"], full_types: ["ViaEnhancedApi"] });
  assert.deepEqual(policy.history_completion, { state_path: "status", pending_values: ["Unknown"], additional_failed_values: ["Disabled"] });
  assert.deepEqual(policy.not_refreshable, { member: "isRefreshable", value: false, status: "NotRefreshable", refused_status: 415 });
  assert.equal(policy.daily_refresh_limit_status, 429);
  const source = read("tools/sources/authoring/semantic-models/actions/dataset-refresh.json");
  assert.equal(source.definitions.Refresh.properties.id.type, "integer");
  for (const n of [110, 183]) {
    const contract = read("power-bi/" + n + "/operation-contract/operation-contract.json");
    const rows = contract.response.variants[0].members.find(m => m.name === policy.history.collection).items;
    assert.deepEqual(rows.members.find(m => m.name === policy.history.id), { name: "id", type: "integer", always_present: false });
  }
});

test("bad refresh requests, ambiguous rules, incompatible states and absent response fields block publication", () => {
  for (const change of [
    p => { p.request.notify = "Unknown"; },
    p => { p.request.full.type = "Other"; },
    p => { p.request.full.table = "missing"; },
    p => { p.request.full.apply_policy = 1; },
    p => { p.history.top = 0; },
    p => { p.history.id = "startTime"; },
    p => { p.history.request_id = "missing"; },
    p => { p.history_completion.pending_values = ["Completed"]; },
    p => { p.history_completion.additional_failed_values = ["Cancelled"]; },
    p => { p.correlation.plain_types = ["Absent"]; },
    p => { p.correlation.without_request_id = "first"; },
    p => { p.correlation.case_sensitive = 1; },
    p => { p.not_refreshable.member = "name"; },
    p => { p.daily_refresh_limit_status = p.not_refreshable.refused_status; },
    p => { p.error_code_members = [["__proto__"]]; },
    p => { p.request_id_headers = ["other"]; },
  ]) {
    const copy = structuredClone(policy);
    change(copy);
    assert.throws(() => checkRefreshExecution(repositoryRoot, copy), /refresh/i, String(change));
  }
});
