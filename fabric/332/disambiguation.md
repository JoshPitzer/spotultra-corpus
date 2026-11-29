---
plane: Fabric
spotultra_id: "332"
operation_id: Items_GetGraphQLApi
capability: graphql-api/graphql-api/get
method: GET
path: /v1/workspaces/{workspaceId}/graphQLApis/{graphQLApiId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 332 — Items_GetGraphQLApi

## Commonly confused with

### Fabric 329 — Items_ListGraphQLApis

This id retrieves a single item by id (GET); fabric 329 lists all items of this type across a workspace.

Choose fabric 329 when: you don't yet know which item you need and want to see them all.
Choose this operation when: you already know the item's ID and want just that one item's details.

### Fabric 330 — Items_CreateGraphQLApi

This id retrieves a single item by id (GET); fabric 330 brings a new item into existence.

Choose fabric 330 when: the item doesn't exist yet.
Choose this operation when: the item already exists and you want its details.

### Fabric 331 — Items_DeleteGraphQLApi

This id retrieves a single item by id (GET); fabric 331 removes an item.

Choose fabric 331 when: you want the item gone.
Choose this operation when: you want to read the item's properties, not remove it.

### Fabric 333 — Items_UpdateGraphQLApi

This id retrieves a single item by id (GET); fabric 333 changes an item's display name or description.

Choose fabric 333 when: you want to modify the item.
Choose this operation when: you only want to read its current properties.

### Fabric 334 — Items_GetGraphQLApiDefinition

This id retrieves the item's metadata — name, description, sensitivity label; fabric 334 retrieves the item's full GraphQL definition payload (its schema), not its item-level properties.

Choose fabric 334 when: you need the GraphQL schema or definition content.
Choose this operation when: you need the item's metadata, not its schema.

### Fabric 335 — Items_UpdateGraphQLApiDefinition

This id retrieves the item's metadata without changing anything; fabric 335 replaces the item's GraphQL definition payload.

Choose fabric 335 when: you need to change the schema content.
Choose this operation when: you only need to read the item's current properties.
