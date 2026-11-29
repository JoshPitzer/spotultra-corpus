---
plane: Fabric
spotultra_id: "802"
operation_id: Items_UpdateLogicalId
capability: fabric-items/item/update-logical-id
method: PATCH
path: /v1/workspaces/{workspaceId}/items/{itemId}/logicalId
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 802 — Items_UpdateLogicalId

## Use this when

- Two items in my workspace conflict because of their logical ids and I need to resolve it.
- I want an item to correspond to its counterpart in another workspace by giving it the same logical id.
- A Git update or deployment fails because of a logical id conflict.
- I am repairing item correspondence after items were recreated by hand.
