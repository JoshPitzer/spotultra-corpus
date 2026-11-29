---
plane: Fabric
spotultra_id: "332"
operation_id: Items_GetGraphQLApi
capability: graphql-api/graphql-api/get
method: GET
path: /v1/workspaces/{workspaceId}/graphQLApis/{graphQLApiId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 332 — Items_GetGraphQLApi

## Use this when

- You already know a GraphQL API item's ID and want to see its current display name and description.
- You want to check a GraphQL API item's sensitivity label or folder placement.
- You need to confirm a specific GraphQL API item still exists before acting on it.
- You want to look up the details of one GraphQL API item without listing every item in the workspace.
- You're verifying that a rename or description change to a GraphQL API item took effect.
- You need a single GraphQL API item's properties to display in an application or report.
