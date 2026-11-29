---
plane: Fabric
spotultra_id: "343"
operation_id: Items_ListItems
capability: fabric-items/item/list
method: GET
path: /v1/workspaces/{workspaceId}/items
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 343 — Items_ListItems

## Use this when

- Someone wants to see every item that exists inside a particular workspace.
- Someone wants a list of only the items of one type — every Lakehouse, every Notebook, every semantic model — within a workspace.
- Someone wants to browse the contents of a specific folder in a workspace, either just that folder or including everything nested underneath it.
- Someone is auditing a workspace and needs to page through a large item count to build a complete inventory.
- Someone wants to see which identity — user, service principal, or managed identity — is currently set as each item's default identity across a workspace.
