---
plane: Fabric
spotultra_id: "459"
operation_id: Items_DeleteMirroredDatabase
capability: mirroring/mirrored-database/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 459 — Items_DeleteMirroredDatabase

## 1. Decommissioning a retired data source

A source database that was mirrored into a workspace has been retired and its mirrored database item is no longer needed. Deleting the item removes it from the workspace, by default with recovery still possible via soft delete.

## 2. Cleaning up a mistakenly created mirrored database

A mirrored database was created with the wrong configuration and needs to be removed immediately so it can be recreated correctly. Deleting it clears the item so a fresh one can take its place.

## 3. Permanently removing a mirrored database with no recovery needed

A workspace owner wants a specific mirrored database gone for good, with no chance of recovery. Setting `hardDelete` to `true` on the delete request performs a permanent removal.
