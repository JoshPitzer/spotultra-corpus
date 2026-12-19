import assert from "node:assert/strict";
import { test } from "node:test";
import { join } from "node:path";
import { loadConfig, repositoryRoot } from "../../update-operations/lib/config.mjs";
import { readJson } from "../../update-operations/lib/files.mjs";
import { checkDeployment } from "../deployment.mjs";

test("deployment resolves every item type and its supported create and update operations", () => {
  assert.deepEqual(checkDeployment(), { deployTypes: 5, deployOperations: 9 });
});

test("malformed deployment roles and incompatible results block publication", () => {
  const original = readJson(join(repositoryRoot, loadConfig().corpus.cliDeployment));
  for (const change of [
    p => { delete p.kinds.semantic_model; },
    p => { p.kinds.profiling_lakehouse.update = "update_report"; },
    p => { p.kinds.report.create = "create_workspace"; },
    p => { p.kinds.report.update = "update_pipeline"; },
    p => { p.kinds.profiling_notebook.format = "script"; },
    p => { p.kinds.profiling_pipeline.update = "read_workspace"; },
    p => { p.item_type = "id"; },
    p => { p.item_id = "unknown"; },
    p => { p.item_id = "workspaceId"; },
    p => { p.failure_message = "error.missing"; },
  ]) {
    const fixture = structuredClone(original);
    change(fixture);
    assert.throws(() => checkDeployment(repositoryRoot, fixture), /Invalid deployment/u, String(change));
  }
});
