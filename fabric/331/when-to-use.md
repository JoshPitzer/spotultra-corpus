---
plane: Fabric
spotultra_id: "331"
operation_id: Items_DeleteGraphQLApi
capability: graphql-api/graphql-api/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/graphQLApis/{graphQLApiId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 331 — Items_DeleteGraphQLApi

## Use this when

- You want to permanently remove an API for GraphQL item you no longer need.
- You want to soft-delete a GraphQL API item so it can potentially be recovered later.
- You're cleaning up unused GraphQL API items from a workspace.
- You need to remove a specific GraphQL API item by its ID because it was created in error.
- You're decommissioning a GraphQL endpoint and want it removed for good, bypassing recovery, using a hard delete.
- You're tearing down a temporary or test workspace item once you're done with it.
