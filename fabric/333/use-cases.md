---
plane: Fabric
spotultra_id: "333"
operation_id: Items_UpdateGraphQLApi
capability: graphql-api/graphql-api/update
method: PATCH
path: /v1/workspaces/{workspaceId}/graphQLApis/{graphQLApiId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 333 — Items_UpdateGraphQLApi

## 1. Renaming a GraphQL API item

A workspace owner wants to give an existing GraphQL API item a clearer, more descriptive display name to match a new naming convention. Updating the item changes its name without affecting its schema or its identity within the workspace.

## 2. Updating a GraphQL API's description

A team's GraphQL endpoint has changed purpose, and its description needs to reflect that. Updating the item's description keeps the workspace's documentation accurate without touching the underlying GraphQL definition.

## 3. Fixing a typo in an item's metadata

After noticing a typo in a GraphQL API item's display name shortly after creating it, a developer corrects it in place. Updating the item lets the fix be made without deleting and recreating the item.
