---
plane: Fabric
spotultra_id: "606"
operation_id: Items_DeleteSparkJobDefinition
capability: spark/spark-job-definition/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 606 — Items_DeleteSparkJobDefinition

## 1. Removing a spark job definition after a project ends

A project that relied on a specific batch Spark job has wrapped up, and the team wants to remove the corresponding spark job definition from the workspace to keep it tidy. This operation deletes the item, soft-deleting it by default so it can still be recovered if needed.

## 2. Cleaning up test spark job definitions

A developer created several spark job definitions while testing a new pipeline and now needs to remove the ones that were only for experimentation. Calling this operation for each test item clears them out of the workspace.

## 3. Permanently purging a spark job definition during workspace teardown

A workspace is being decommissioned entirely, and its spark job definitions need to be permanently removed with no chance of recovery. Calling this operation with `hardDelete=true` for each item ensures they're gone for good.
