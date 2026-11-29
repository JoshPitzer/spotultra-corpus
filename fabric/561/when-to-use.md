---
plane: Fabric
spotultra_id: "561"
operation_id: Items_DeleteReflex
capability: reflexes/reflex/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/reflexes/{reflexId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 561 — Items_DeleteReflex

## Use this when

- A specific Reflex (Data Activator) item is no longer needed and should be removed from its workspace.
- You're decommissioning an alerting or monitoring process and need to clean up the Reflex item that backed it.
- You want the item soft-deleted, keeping the possibility of recovery, rather than permanently destroyed.
- You need the item permanently and irreversibly removed, using the hard-delete option, with no possibility of recovery.
- You're tidying up a workspace by removing obsolete or duplicate Reflex items you've already identified by ID.
