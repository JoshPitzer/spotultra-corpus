---
plane: Fabric
spotultra_id: "434"
operation_id: Items_DeleteMap
capability: maps/map/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/maps/{mapId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 434 — Items_DeleteMap

## Use this when

- I want to remove a Map item that's no longer needed from a workspace.
- I'm cleaning up a workspace and need to get rid of outdated or duplicate Map visualizations.
- I want to soft-delete a Map so it can potentially still be recovered later.
- I need to permanently and irrecoverably remove a Map, and want to bypass soft deletion entirely.
- I decommissioned a project and its associated geospatial Map item should be removed along with it.
- I created a test or throwaway Map and now want it gone.
