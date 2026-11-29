---
plane: Fabric
spotultra_id: "510"
operation_id: Items_DeleteNotebook
capability: notebook/notebook/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/notebooks/{notebookId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 510 — Items_DeleteNotebook

## Use this when

- You need to remove a specific, no-longer-needed notebook from a workspace.
- You want a notebook soft-deleted, leaving a chance to recover it later, rather than permanently destroyed.
- You need to permanently and irreversibly purge a notebook, for example to satisfy a data-retention or compliance requirement.
- You're cleaning up leftover notebooks after a project, migration, or workspace reorganization is complete.
- You're scripting teardown of temporary or test notebooks created during automated testing.
