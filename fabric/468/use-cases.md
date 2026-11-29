---
plane: Fabric
spotultra_id: "468"
operation_id: Items_ListMirroredWarehouses
capability: mirroring/mirrored-warehouse/list
method: GET
path: /v1/workspaces/{workspaceId}/mirroredWarehouses
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 468 — Items_ListMirroredWarehouses

## 1. Taking inventory of a workspace's mirrored warehouses

Someone managing a workspace wants a complete picture of every Mirrored Warehouse item it contains, including their names, descriptions, and sensitivity labels. Listing the mirrored warehouses in the workspace returns all of them in one call, with an option to page through the results if there are many.

## 2. Finding a mirrored warehouse's ID before acting on it

A script needs to look up the ID of a mirrored warehouse by its display name so it can be referenced in another operation. Listing the mirrored warehouses in the workspace and matching on `displayName` gives the corresponding `id`.

## 3. Scoping a review to one folder's mirrored warehouses

A team organizes its workspace items into folders and wants to review only the mirrored warehouses that live in one specific folder, not the whole workspace. Listing mirrored warehouses with `rootFolderId` set to that folder, and `recursive` set to false, returns just the items directly in that folder.
