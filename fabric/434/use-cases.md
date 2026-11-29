---
plane: Fabric
spotultra_id: "434"
operation_id: Items_DeleteMap
capability: maps/map/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/maps/{mapId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 434 — Items_DeleteMap

## 1. Cleaning up an outdated geospatial dashboard

A team retired a project and its Map visualization is no longer relevant. Deleting the Map by its ID removes it from the workspace, soft-deleting it by default so it isn't shown but could potentially still be recovered.

## 2. Permanently removing a Map that contained sensitive test data

A Map was created during testing with data that should never persist, even in a recoverable state. Calling delete with `hardDelete=true` permanently removes the Map with no possibility of recovery.

## 3. Reducing workspace clutter during a governance review

During a workspace audit, several duplicate or unused Map items are identified for removal. Deleting each one by its `mapId` clears them out of the workspace's item list.
