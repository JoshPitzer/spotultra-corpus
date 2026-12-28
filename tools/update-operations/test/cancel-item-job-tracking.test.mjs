import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { repositoryRoot } from "../lib/config.mjs";

const root = process.env.SPOTULTRA_CORPUS_TEST_ROOT ?? repositoryRoot;
const read = (file) => JSON.parse(readFileSync(path.join(root, file), "utf8"));
const source = read("tools/sources/authoring/fabric-jobs/actions/item-jobs.json");
const contract = (id) => read(`fabric/${id}/operation-contract/operation-contract.json`);
const statusPath = contract("368").path;

function tracking(id) {
  const operation = contract(id);
  const { lifecycle } = operation.response.variants.find(({ status }) => status === 202);
  assert.equal(lifecycle.kind, "accepted_with_reconciliation_read");
  const reads = source.paths[operation.path].post.responses["202"]["x-spotultra-reconciliation-reads"];
  const annotated = reads.find((entry) => entry.target_path === statusPath && entry.disposition === "poll");
  const published = (lifecycle.reads ?? [lifecycle.read]).find((entry) => entry.spotultra_id === "368");
  assert.deepEqual(published.completion, annotated.completion);
  return published;
}

test("fabric/369 succeeds only when the requested job instance is Cancelled", () => {
  const cancellation = tracking("369");
  assert.deepEqual(cancellation.bindings, ["workspaceId", "itemId", "jobInstanceId"].map((name) => ({
    from: `path:${name}`, to: `path:${name}`,
  })));
  assert.deepEqual(cancellation.completion, {
    path: "response:status",
    pending_values: ["NotStarted", "InProgress"],
    succeeded_values: ["Cancelled"],
    failed_values: ["Failed", "Deduped"],
    ended_values: ["Completed"],
  });
});

test("fabric/370 still treats a cancelled run as unsuccessful", () => {
  assert.deepEqual(tracking("370").completion, {
    path: "response:status",
    pending_values: ["NotStarted", "InProgress"],
    succeeded_values: ["Completed", "Deduped"],
    failed_values: ["Failed", "Cancelled"],
  });
});
