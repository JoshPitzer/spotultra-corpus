---
plane: Fabric
spotultra_id: "329"
operation_id: Items_ListGraphQLApis
capability: graphql-api/graphql-api/list
method: GET
path: /v1/workspaces/{workspaceId}/graphQLApis
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 329 — Items_ListGraphQLApis

## Commonly confused with

### Fabric 330 — Items_CreateGraphQLApi

This id lists all items of this type; fabric 330 creates a new API for GraphQL item in the workspace.

Choose fabric 330 when: you need to provision a brand-new API for GraphQL item in a workspace.
Choose this operation when: you need to see the API for GraphQL items that already exist in a workspace.

### Fabric 331 — Items_DeleteGraphQLApi

This id lists all items of this type; fabric 331 permanently or soft-deletes a single API for GraphQL item identified by its ID.

Choose fabric 331 when: you need to remove a specific API for GraphQL item from a workspace.
Choose this operation when: you need to see which API for GraphQL items are present, not remove any of them.

### Fabric 332 — Items_GetGraphQLApi

This id lists all items of this type; fabric 332 retrieves the properties of one specific API for GraphQL item identified by its ID.

Choose fabric 332 when: you already know which API for GraphQL item you want and need its details.
Choose this operation when: you don't yet know the item's identifier and need the full set for the workspace.

### Fabric 333 — Items_UpdateGraphQLApi

This id lists all items of this type; fabric 333 changes the display name or description of one existing API for GraphQL item.

Choose fabric 333 when: you need to rename or redescribe a specific API for GraphQL item.
Choose this operation when: you only need to see what items exist, not change any of them.

### Fabric 334 — Items_GetGraphQLApiDefinition

This id lists all items of this type; fabric 334 retrieves the full GraphQL definition payload of one specific item.

Choose fabric 334 when: you need the underlying GraphQL schema content of a specific API for GraphQL item.
Choose this operation when: you need an inventory of items, not the content of any one item's definition.

### Fabric 335 — Items_UpdateGraphQLApiDefinition

This id lists all items of this type; fabric 335 overrides the GraphQL definition payload of one specific item.

Choose fabric 335 when: you need to replace the GraphQL schema content of a specific API for GraphQL item.
Choose this operation when: you only need to know which items exist, not change any item's definition.
