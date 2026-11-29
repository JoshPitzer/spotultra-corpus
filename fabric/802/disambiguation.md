---
plane: Fabric
spotultra_id: "802"
operation_id: Items_UpdateLogicalId
capability: fabric-items/item/update-logical-id
method: PATCH
path: /v1/workspaces/{workspaceId}/items/{itemId}/logicalId
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 802 — Items_UpdateLogicalId

## Commonly confused with

### Fabric 351 — Items_UpdateItem

fabric/351 updates an item's display name and description, not its logical id.

Choose Fabric 351 when: you need to rename an item or change its description.

### Fabric 350 — Items_GetItem

fabric/350 reads an item, including its current `logicalId`, without changing anything.

Choose Fabric 350 when: you only need to see the item's logical id.

### Fabric 383 — Items_UpdateItemDefinition

fabric/383 replaces an item's definition content; it does not change the logical id.

Choose Fabric 383 when: you need to change what the item contains.

### Fabric 317 — Git_UpdateFromGit

fabric/317 updates the workspace from Git, which is where logical id conflicts often appear; this operation fixes the id itself.

Choose Fabric 317 when: the conflict is resolved and you want to pull Git changes into the workspace.
