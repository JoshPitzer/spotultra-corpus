---
plane: Fabric
spotultra_id: "334"
operation_id: Items_GetGraphQLApiDefinition
capability: graphql-api/graphql-api/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/graphQLApis/{graphQLApiId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 334 — Items_GetGraphQLApiDefinition

## Commonly confused with

### Fabric 329 — Items_ListGraphQLApis

This id retrieves the item's full definition payload (POST getDefinition); fabric 329 lists all items of this type without returning any item's schema content.

Choose fabric 329 when: you want to see which items exist.
Choose this operation when: you already know the item and want its schema content.

### Fabric 330 — Items_CreateGraphQLApi

This id retrieves the item's full definition payload (POST getDefinition); fabric 330 brings a new item into existence, optionally with an initial definition.

Choose fabric 330 when: the item doesn't exist yet.
Choose this operation when: the item already exists and you want to read its current definition.

### Fabric 331 — Items_DeleteGraphQLApi

This id retrieves the item's full definition payload (POST getDefinition); fabric 331 removes an item entirely.

Choose fabric 331 when: you want the item gone.
Choose this operation when: you want to read the item's schema content, keeping the item.

### Fabric 332 — Items_GetGraphQLApi

This id retrieves the item's full definition payload (POST getDefinition); fabric 332 retrieves the item's metadata — name, description, sensitivity label — not its GraphQL schema content.

Choose fabric 332 when: you need the item's basic properties.
Choose this operation when: you need the actual schema or definition payload.

### Fabric 333 — Items_UpdateGraphQLApi

This id retrieves the item's full definition payload (POST getDefinition); fabric 333 changes the item's display name or description, not its schema.

Choose fabric 333 when: you're renaming or redescribing the item.
Choose this operation when: you want to read its schema content.

### Fabric 335 — Items_UpdateGraphQLApiDefinition

This id retrieves the item's current definition without changing it; fabric 335 replaces the item's definition content.

Choose fabric 335 when: you want to write a new definition.
Choose this operation when: you want to read the current definition, not change it.
