---
plane: Fabric
spotultra_id: "331"
operation_id: Items_DeleteGraphQLApi
capability: graphql-api/graphql-api/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/graphQLApis/{graphQLApiId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 331 — Items_DeleteGraphQLApi

## Commonly confused with

### Fabric 329 — Items_ListGraphQLApis

This id deletes an item by id (DELETE); fabric 329 lists all items of this type without removing any.

Choose fabric 329 when: you want to see what items exist.
Choose this operation when: you already know which item to remove and want it gone.

### Fabric 330 — Items_CreateGraphQLApi

This id deletes an item by id (DELETE); fabric 330 creates a new item.

Choose fabric 330 when: you need to add a new API for GraphQL item.
Choose this operation when: you need to remove an existing one.

### Fabric 332 — Items_GetGraphQLApi

This id deletes an item by id (DELETE); fabric 332 retrieves an item's properties without changing it.

Choose fabric 332 when: you want to inspect an item, not remove it.
Choose this operation when: you want that item gone.

### Fabric 333 — Items_UpdateGraphQLApi

This id deletes an item by id (DELETE); fabric 333 changes an item's display name or description while keeping the item.

Choose fabric 333 when: you want to modify an item but keep it.
Choose this operation when: you want the item removed entirely.

### Fabric 334 — Items_GetGraphQLApiDefinition

This id deletes an item by id (DELETE); fabric 334 retrieves an existing item's GraphQL definition content.

Choose fabric 334 when: you need to read the definition of an item you're keeping.
Choose this operation when: you want the item itself removed.

### Fabric 335 — Items_UpdateGraphQLApiDefinition

This id deletes an item by id (DELETE); fabric 335 replaces an existing item's definition content while keeping the item.

Choose fabric 335 when: you want to change the schema of an item you're keeping.
Choose this operation when: you want the item removed, not modified.
