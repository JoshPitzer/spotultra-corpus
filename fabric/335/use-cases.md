---
plane: Fabric
spotultra_id: "335"
operation_id: Items_UpdateGraphQLApiDefinition
capability: graphql-api/graphql-api/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/graphQLApis/{graphQLApiId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 335 — Items_UpdateGraphQLApiDefinition

## 1. Deploying a new schema version to a GraphQL API

A team has revised a GraphQL API item's schema in an external editor and needs to push the new version live. Updating the definition replaces the item's schema content with the new version.

## 2. Syncing a source-controlled schema into a workspace

An engineer keeps a GraphQL API's schema in source control and wants the Fabric workspace's item to match the latest committed version. Updating the definition with the current source-controlled content keeps the two in sync.

## 3. Refreshing an item's metadata alongside its schema

While updating a GraphQL API item's schema, a developer also wants its display name refreshed based on the .platform file bundled with the new definition. Setting `updateMetadata` to true applies both changes together.
