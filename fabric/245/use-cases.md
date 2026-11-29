---
plane: Fabric
spotultra_id: "245"
operation_id: Items_DeleteEnvironment
capability: spark/environment/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/environments/{environmentId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 245 — Items_DeleteEnvironment

## 1. Cleaning up an unused environment

A workspace has accumulated an environment left over from a finished experiment that nobody uses anymore. Deleting it with the default soft-delete behavior removes it from the workspace while leaving room for recovery if the item type supports it.

## 2. Permanently removing an environment for compliance

An organization needs to permanently destroy an environment that may have held sensitive configuration, with no possibility of recovery, to satisfy a data-retention policy. Calling this operation with `hardDelete=true` performs that permanent removal.

## 3. Decommissioning a project's workspace resources

When a project wraps up, an administrator removes all of its dedicated Fabric items, including its Spark environment, as part of tearing down the workspace. Deleting the environment is one step in that cleanup process.
