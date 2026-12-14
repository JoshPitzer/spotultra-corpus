import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { repositoryRoot } from "../lib/config.mjs";
const root = process.env.SPOTULTRA_CORPUS_TEST_ROOT ?? repositoryRoot;
const read = (file) => JSON.parse(readFileSync(path.join(root, file), "utf8"));
const source = read("tools/sources/authoring/data-factory/actions/copy-job.json");
const op = source.paths["/v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/instances"].post;
const lifecycle = read("fabric/815/operation-contract/operation-contract.json").response.variants[0].lifecycle;
test("Copy Job tracking preserves typed and documented generic candidates with bound identity", () => {
  assert.equal(lifecycle.kind, "accepted_with_reconciliation_read");
  assert.deepEqual(lifecycle.reads.map((entry) => entry.spotultra_id), ["762", "368"]);
  assert.deepEqual(lifecycle.reads.map((entry) => entry.bindings), [
    [{ from: "path:workspaceId", to: "path:workspaceId" }, { from: "path:copyJobId", to: "path:copyJobId" }],
    [{ from: "path:workspaceId", to: "path:workspaceId" }, { from: "path:copyJobId", to: "path:itemId" }],
  ]);
  for (const entry of lifecycle.reads) {
    assert.equal(entry.disposition, "poll");
    assert.equal(entry.target.kind, "response_location");
    assert.deepEqual(entry.completion, { path: "response:status", pending_values: ["NotStarted", "InProgress"], succeeded_values: ["Completed", "Deduped"], failed_values: ["Failed", "Cancelled"] });
  }
});
test("source annotations and generated tracking agree without rewriting the typed route", () => {
  assert.deepEqual(op.responses["202"]["x-spotultra-reconciliation-reads"].map((entry) => entry.bindings), lifecycle.reads.map((entry) => entry.bindings));
  const candidates = op.responses["202"]["x-spotultra-reconciliation-reads"];
  assert.equal(candidates.length, 2);
  assert.equal(candidates[0].target_path, read("fabric/762/operation-contract/operation-contract.json").path);
  assert.equal(candidates[1].target_path, read("fabric/368/operation-contract/operation-contract.json").path);
});
