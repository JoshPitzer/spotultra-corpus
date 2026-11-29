---
plane: Fabric
spotultra_id: "722"
operation_id: Items_Get_Downstream_Relations_(beta)
capability: fabric-items/item-relations/get-downstream-relations
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/relations/downstream?beta=true
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---
# Fabric 722 — Items_Get_Downstream_Relations_(beta)

## 1. Assessing the blast radius before deleting an item

Before deleting a lakehouse, an engineer checks its downstream relations to see every item that
reads from it, so they can warn or update those owners first.
