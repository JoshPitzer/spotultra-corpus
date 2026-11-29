---
plane: Fabric
spotultra_id: "447"
operation_id: Items_ListMirroredCatalogs
capability: mirroring/mirrored-catalog/list
method: GET
path: /v1/workspaces/{workspaceId}/mirroredCatalogs
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 447 — Items_ListMirroredCatalogs

## 1. Workspace inventory review

A workspace administrator wants a full inventory of what's been set up in a workspace before a governance review, including which Iceberg REST Catalogs have been mirrored in. Listing Mirrored Catalogs gives the display names, source connections, and scopes in one call.

## 2. Finding the right catalog ID

An engineer needs to check on or update a specific Mirrored Catalog but only knows its display name, not its ID. Listing the workspace's Mirrored Catalogs surfaces the ID needed to target that item with the get, update, or delete operations.

## 3. Folder-scoped mirroring audit

A team lead wants to confirm that only catalogs belonging to their team's folder are present, without pulling in catalogs from other folders in the same workspace. Listing with `rootFolderId` set to that folder and `recursive` set appropriately returns just the catalogs scoped to that folder.
