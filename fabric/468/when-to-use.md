---
plane: Fabric
spotultra_id: "468"
operation_id: Items_ListMirroredWarehouses
capability: mirroring/mirrored-warehouse/list
method: GET
path: /v1/workspaces/{workspaceId}/mirroredWarehouses
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 468 — Items_ListMirroredWarehouses

## Use this when

- You want to see every Mirrored Warehouse item that exists in a workspace.
- You need to find the ID of a specific mirrored warehouse by its display name before acting on it elsewhere.
- You're auditing a workspace's contents and want to know how many mirrored warehouses it holds, and which folders they're organized under.
- You want to check the sensitivity labels or tags applied to the mirrored warehouses in a workspace.
- You need to list only the mirrored warehouses in one particular folder, rather than the whole workspace.
- You're paging through a workspace with a large number of mirrored warehouse items to build a complete inventory.
