---
plane: Fabric
spotultra_id: "459"
operation_id: Items_DeleteMirroredDatabase
capability: mirroring/mirrored-database/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 459 — Items_DeleteMirroredDatabase

## Use this when

- I no longer need a mirrored database and want to remove it from the workspace.
- I want to permanently delete a mirrored database and skip any recovery window.
- I'm decommissioning a data source and want its mirrored database item removed as part of cleanup.
- I'm cleaning up a workspace's items and one of the mirrored databases is obsolete.
- I created a mirrored database by mistake and want it removed.
- I need to free up the workspace's item count by removing a mirrored database that's no longer used.
