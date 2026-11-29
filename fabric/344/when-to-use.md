---
plane: Fabric
spotultra_id: "344"
operation_id: Items_CreateItem
capability: fabric-items/item/create
method: POST
path: /v1/workspaces/{workspaceId}/items
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 344 — Items_CreateItem

## Use this when

- Someone wants to add a brand-new Lakehouse, Notebook, semantic model, or other supported item to a workspace.
- Someone wants the new item placed directly into a particular folder within the workspace rather than at the workspace root.
- Someone wants to create an item and seed it immediately with a full definition (its underlying files) instead of an empty shell.
- Someone wants to create an item using type-specific creation properties provided at creation time.
- Someone wants a sensitivity label applied to an item as part of creating it.
- Someone is provisioning a new workspace's contents and needs to add each item programmatically rather than through the UI.
