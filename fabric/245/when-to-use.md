---
plane: Fabric
spotultra_id: "245"
operation_id: Items_DeleteEnvironment
capability: spark/environment/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/environments/{environmentId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 245 — Items_DeleteEnvironment

## Use this when

- You need to remove an environment that's no longer needed in a workspace.
- You're cleaning up unused or duplicate environments as part of workspace housekeeping.
- You want an environment soft-deleted so it can potentially be recovered later, rather than permanently destroyed.
- You need to permanently and irrecoverably delete an environment, for example to satisfy a data-retention requirement.
- You're decommissioning a project and need to remove its associated Spark environment along with other items.
