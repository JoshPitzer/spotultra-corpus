---
plane: Fabric
spotultra_id: "723"
operation_id: Items_Get_Upstream_Relations_(beta)
capability: fabric-items/item-relations/get-upstream-relations
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/relations/upstream?beta=true
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---
# Fabric 723 — Items_Get_Upstream_Relations_(beta)

## Commonly confused with

### Fabric 722 — Items_Get_Downstream_Relations_(beta)

This operation returns items upstream of the specified item (items it depends on); sibling
Fabric 722 returns items downstream of it (items that depend on it) instead.

Choose Fabric 722 when: you want to know what depends on this item.
Choose this operation when: you want to know what this item depends on.
