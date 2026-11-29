---
plane: Fabric
spotultra_id: "335"
operation_id: Items_UpdateGraphQLApiDefinition
capability: graphql-api/graphql-api/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/graphQLApis/{graphQLApiId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 335 — Items_UpdateGraphQLApiDefinition

## Use this when

- You want to replace an existing GraphQL API item's schema with a new version.
- You're deploying an updated GraphQL schema to a GraphQL API item that already exists.
- You want to push a new definition to a GraphQL API item and refresh its metadata from the accompanying .platform file at the same time.
- You're syncing a source-controlled GraphQL schema into a Fabric workspace's GraphQL API item.
- You need to overwrite a GraphQL API item's definition after making changes in an external editor.
