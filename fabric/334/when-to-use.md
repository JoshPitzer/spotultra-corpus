---
plane: Fabric
spotultra_id: "334"
operation_id: Items_GetGraphQLApiDefinition
capability: graphql-api/graphql-api/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/graphQLApis/{graphQLApiId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 334 — Items_GetGraphQLApiDefinition

## Use this when

- You want to export or back up a GraphQL API item's underlying schema definition.
- You need to inspect the actual GraphQL schema content behind an API for GraphQL item.
- You're migrating a GraphQL API item's definition to another workspace and need to read its current content first.
- You want to review a GraphQL API's schema as part of a code or configuration review.
- You need the raw definition payload of a GraphQL API item to compare against a source-controlled copy.
