---
plane: Fabric
spotultra_id: "329"
operation_id: Items_ListGraphQLApis
capability: graphql-api/graphql-api/list
method: GET
path: /v1/workspaces/{workspaceId}/graphQLApis
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 329 — Items_ListGraphQLApis

## Use this when

- You want to see every API for GraphQL item that currently exists in a workspace.
- You're auditing a workspace and need a full inventory of its GraphQL API items before deciding what to change.
- You want to page through a workspace's GraphQL API items when there are more of them than fit in a single response.
- You need to confirm a GraphQL API item was created successfully by checking whether it now appears in the workspace's listing.
- You want to scope your search to a specific folder in the workspace, or expand it to include nested folders.
- You're building a catalog of a workspace's GraphQL API endpoints for documentation or governance purposes.
