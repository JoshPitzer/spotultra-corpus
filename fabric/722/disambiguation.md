---
plane: Fabric
spotultra_id: "722"
operation_id: Items_Get_Downstream_Relations_(beta)
capability: fabric-items/item-relations/get-downstream-relations
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/relations/downstream?beta=true
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---
# Fabric 722 — Items_Get_Downstream_Relations_(beta)

## Commonly confused with

### Fabric 723 — Items_Get_Upstream_Relations_(beta)

This operation returns items downstream of the specified item (items that depend on it); sibling
Fabric 723 returns items upstream of it (items it depends on) instead.

Choose Fabric 723 when: you want to know what this item depends on.
Choose this operation when: you want to know what depends on this item.
