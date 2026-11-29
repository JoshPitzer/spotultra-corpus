---
plane: Fabric
spotultra_id: "435"
operation_id: Items_GetMap
capability: maps/map/get
method: GET
path: /v1/workspaces/{workspaceId}/maps/{mapId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 435 — Items_GetMap

## Use this when

- I already know a Map's ID and want to see its current display name and description.
- I need to confirm a specific Map still exists in a workspace.
- I want to check what folder a Map currently lives in.
- I need to see whether a sensitivity label is applied to a particular Map.
- I want to look up a single Map's basic details without pulling the full list of Maps in the workspace.
- I'm verifying a Map's properties before deciding whether to update or delete it.
