---
plane: Fabric
spotultra_id: "432"
operation_id: Items_ListMaps
capability: maps/map/list
method: GET
path: /v1/workspaces/{workspaceId}/maps
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 432 — Items_ListMaps

## Use this when

- I want to see every Map item that exists in a workspace.
- I need to find a Map's ID before I can read, update, or delete it.
- I'm auditing a workspace's contents and want to know which geospatial Map visualizations it holds.
- I want to check whether a Map with a particular name already exists in a workspace before creating a new one.
- I need to list only the Maps directly in a folder, without pulling in ones from nested subfolders.
- I want to page through a workspace's Maps because there are too many to return in one call.
- I'm scoping a workspace inventory or cleanup effort and need the full set of Map items as a starting point.
