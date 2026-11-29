---
plane: Fabric
spotultra_id: "652"
operation_id: Items_ListWarehouseSnapshots
capability: warehouse/warehouse-snapshot/list
method: GET
path: /v1/workspaces/{workspaceId}/warehouseSnapshots
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 652 — Items_ListWarehouseSnapshots

## Use this when

- You want to see every warehouse snapshot that exists in a workspace.
- You need to find which snapshots were taken from a particular parent warehouse.
- You want to check what point-in-time date each snapshot in a workspace represents.
- You're auditing a workspace for old or stale warehouse snapshots that should be cleaned up.
- You need to list the snapshots inside a specific folder of a workspace, rather than the whole workspace.
- You're building an inventory of warehouse snapshots across a workspace before deciding which ones to keep, update, or remove.
