---
plane: Fabric
spotultra_id: "457"
operation_id: Items_ListMirroredDatabases
capability: mirroring/mirrored-database/list
method: GET
path: /v1/workspaces/{workspaceId}/mirroredDatabases
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 457 — Items_ListMirroredDatabases

## 1. Taking inventory of a workspace's mirrored databases

A workspace administrator wants to know exactly which external databases are being mirrored into a given workspace before making capacity or governance decisions. Listing mirrored databases in the workspace returns the full set of items with their display names and IDs.

## 2. Finding a mirrored database's ID to act on it next

Before getting, updating, or deleting a specific mirrored database, its item ID is needed. Listing the workspace's mirrored databases and matching on display name supplies that ID.

## 3. Scoping a report to one folder's mirrored databases

A caller organizes a workspace into folders and wants to report only on the mirrored databases inside one specific folder, not the whole workspace. Supplying that folder's ID as `rootFolderId` narrows the listing to just that folder's contents.
