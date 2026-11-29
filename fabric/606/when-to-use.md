---
plane: Fabric
spotultra_id: "606"
operation_id: Items_DeleteSparkJobDefinition
capability: spark/spark-job-definition/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 606 — Items_DeleteSparkJobDefinition

## Use this when

- A spark job definition is no longer needed and should be removed from the workspace.
- You're cleaning up leftover or duplicate spark job definitions created during testing or development.
- You want the item recoverable for a while after removal, using the default soft-delete behavior.
- You need to permanently and immediately remove a spark job definition, with no possibility of recovery, using a hard delete.
- You're decommissioning a workspace and removing its spark job definitions as part of teardown.
- An automated cleanup process needs to delete spark job definitions that match a retirement policy.
