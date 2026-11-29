---
plane: Fabric
spotultra_id: "330"
operation_id: Items_CreateGraphQLApi
capability: graphql-api/graphql-api/create
method: POST
path: /v1/workspaces/{workspaceId}/graphQLApis
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 330 — Items_CreateGraphQLApi

## Use this when

- You want to provision a brand-new API for GraphQL item in a workspace.
- You're setting up a GraphQL endpoint for a workspace and need to create the item before configuring it further.
- You want to create a GraphQL API item and load its schema definition in the same call.
- You need to place a new GraphQL API item into a specific folder within a workspace as it's created.
- You want to apply a sensitivity label to a GraphQL API item at the moment it's created.
- You're scripting the setup of multiple workspaces and need to create a GraphQL API item as one of the standard items in each.
