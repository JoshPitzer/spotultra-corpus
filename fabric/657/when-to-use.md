---
plane: Fabric
spotultra_id: "657"
operation_id: Items_ListWarehouses
capability: warehouse/warehouse/list
method: GET
path: /v1/workspaces/{workspaceId}/warehouses
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 657 — Items_ListWarehouses

## Use this when

- You want to see every warehouse that exists in a particular workspace.
- You need to find a warehouse's ID because you only know it by name or by the workspace it lives in.
- You're auditing a workspace and want an inventory of all its warehouses, including creation and last-updated dates.
- You want to check which warehouses live directly in a workspace versus inside a specific folder within it.
- You're building a picker or dropdown that needs to show all available warehouses in a workspace to a user.
- You need to page through a large set of warehouses in a workspace that has more than fits on one page of results.
