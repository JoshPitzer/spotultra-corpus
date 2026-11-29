---
plane: Fabric
spotultra_id: "333"
operation_id: Items_UpdateGraphQLApi
capability: graphql-api/graphql-api/update
method: PATCH
path: /v1/workspaces/{workspaceId}/graphQLApis/{graphQLApiId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 333 — Items_UpdateGraphQLApi

## Commonly confused with

### Fabric 329 — Items_ListGraphQLApis

This id updates an existing item by id (PATCH); fabric 329 lists all items of this type.

Choose fabric 329 when: you want to see what items exist.
Choose this operation when: you already know the item and want to change its name or description.

### Fabric 330 — Items_CreateGraphQLApi

This id updates an existing item by id (PATCH); fabric 330 brings a new item into existence.

Choose fabric 330 when: the item doesn't exist yet.
Choose this operation when: the item already exists and you want to modify its properties.

### Fabric 331 — Items_DeleteGraphQLApi

This id updates an existing item by id (PATCH); fabric 331 removes an item entirely.

Choose fabric 331 when: you want the item gone.
Choose this operation when: you want to keep the item but change its name or description.

### Fabric 332 — Items_GetGraphQLApi

This id updates an existing item by id (PATCH); fabric 332 reads an item's current properties without changing them.

Choose fabric 332 when: you only need to view the item's current details.
Choose this operation when: you want to change its display name or description.

### Fabric 334 — Items_GetGraphQLApiDefinition

This id updates the item's display name or description, not its schema; fabric 334 retrieves the item's GraphQL schema or definition content.

Choose fabric 334 when: you need to read the schema.
Choose this operation when: you're changing the item's name or description, not its schema.

### Fabric 335 — Items_UpdateGraphQLApiDefinition

This id updates the item's display name or description, not its schema; fabric 335 replaces the item's GraphQL schema or definition content.

Choose fabric 335 when: you need to change the schema.
Choose this operation when: you're changing the item's name or description, not its schema.
