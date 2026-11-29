---
plane: Fabric
spotultra_id: "330"
operation_id: Items_CreateGraphQLApi
capability: graphql-api/graphql-api/create
method: POST
path: /v1/workspaces/{workspaceId}/graphQLApis
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 330 — Items_CreateGraphQLApi

## Commonly confused with

### Fabric 329 — Items_ListGraphQLApis

This id creates a new item (POST); fabric 329 lists every API for GraphQL item already present in a workspace.

Choose fabric 329 when: you need to see items that already exist.
Choose this operation when: you need to bring a brand-new API for GraphQL item into existence.

### Fabric 331 — Items_DeleteGraphQLApi

This id creates a new item (POST); fabric 331 permanently or soft-deletes an existing API for GraphQL item.

Choose fabric 331 when: you need to remove an item that already exists.
Choose this operation when: you need to add a new item, not remove one.

### Fabric 332 — Items_GetGraphQLApi

This id creates a new item (POST); fabric 332 retrieves the properties of one existing API for GraphQL item.

Choose fabric 332 when: you need details about an item that already exists.
Choose this operation when: the item doesn't exist yet and needs to be created.

### Fabric 333 — Items_UpdateGraphQLApi

This id creates a new item (POST); fabric 333 changes the display name or description of an existing item.

Choose fabric 333 when: you need to modify an item that already exists.
Choose this operation when: you're bringing a new item into existence rather than modifying one.

### Fabric 334 — Items_GetGraphQLApiDefinition

This id creates a new item (POST), optionally with an initial definition; fabric 334 retrieves the full GraphQL definition payload of an item that already exists.

Choose fabric 334 when: you need the definition content of an item that already exists.
Choose this operation when: the item doesn't exist yet — creating it is what establishes the item, whether or not an initial definition is supplied.

### Fabric 335 — Items_UpdateGraphQLApiDefinition

This id creates a new item (POST); fabric 335 overrides the definition of an item that already exists.

Choose fabric 335 when: you need to replace the definition content of an item that already exists.
Choose this operation when: the item itself doesn't exist yet.
