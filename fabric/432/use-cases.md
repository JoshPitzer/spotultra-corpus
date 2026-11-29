---
plane: Fabric
spotultra_id: "432"
operation_id: Items_ListMaps
capability: maps/map/list
method: GET
path: /v1/workspaces/{workspaceId}/maps
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 432 — Items_ListMaps

## 1. Taking inventory of a workspace's geospatial visualizations

A workspace administrator wants to know how many Map items exist in a workspace and what they're named, as part of a broader review of workspace content. Listing the Maps returns every Map's display name, description, and ID in one paginated call.

## 2. Finding a Map's ID to act on it next

Someone needs to update or delete a specific Map by name but only has the display name, not the ID. Listing the workspace's Maps and matching on `displayName` gives the `id` needed for the follow-up get, update, or delete call.

## 3. Checking for a naming collision before creating a new Map

Before creating a new Map, a caller wants to confirm no Map with the intended display name already exists in the workspace, since Map creation fails if the display name is already in use. Listing the existing Maps surfaces any name collision up front.
