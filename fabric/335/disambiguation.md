---
plane: Fabric
spotultra_id: "335"
operation_id: Items_UpdateGraphQLApiDefinition
capability: graphql-api/graphql-api/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/graphQLApis/{graphQLApiId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 335 — Items_UpdateGraphQLApiDefinition

## Commonly confused with

### Fabric 329 — Items_ListGraphQLApis

This id updates the item's full definition payload (POST updateDefinition); fabric 329 lists all items of this type without changing any item's schema.

Choose fabric 329 when: you want to see which items exist.
Choose this operation when: you already know the item and want to replace its schema.

### Fabric 330 — Items_CreateGraphQLApi

This id updates the item's full definition payload (POST updateDefinition); fabric 330 brings a new item into existence, optionally with an initial definition.

Choose fabric 330 when: the item doesn't exist yet.
Choose this operation when: the item already exists and you want to replace its current definition.

### Fabric 331 — Items_DeleteGraphQLApi

This id updates the item's full definition payload (POST updateDefinition); fabric 331 removes an item entirely.

Choose fabric 331 when: you want the item gone.
Choose this operation when: you want to keep the item and replace its schema.

### Fabric 332 — Items_GetGraphQLApi

This id updates the item's full definition payload (POST updateDefinition); fabric 332 retrieves the item's metadata — name, description, sensitivity label — and changes nothing.

Choose fabric 332 when: you need the item's basic properties.
Choose this operation when: you need to write a new schema to the item.

### Fabric 333 — Items_UpdateGraphQLApi

This id updates the item's full definition payload (POST updateDefinition); fabric 333 changes the item's display name or description, not its schema.

Choose fabric 333 when: you're renaming or redescribing the item.
Choose this operation when: you want to replace its GraphQL schema content.

### Fabric 334 — Items_GetGraphQLApiDefinition

This id updates the item's full definition payload (POST updateDefinition); fabric 334 retrieves the item's current schema or definition content without changing it.

Choose fabric 334 when: you want to read the current definition.
Choose this operation when: you want to write and replace the definition.
