---
plane: Fabric
spotultra_id: "329"
operation_id: Items_ListGraphQLApis
capability: graphql-api/graphql-api/list
method: GET
path: /v1/workspaces/{workspaceId}/graphQLApis
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 329 — Items_ListGraphQLApis

## 1. Taking inventory of a workspace's GraphQL APIs

A workspace administrator wants a full accounting of every API for GraphQL item that has been created in a workspace before a cleanup or audit. Listing the items surfaces each one's ID, name, and description in a single call, without needing to know any item IDs in advance. This gives a starting point for deciding what to keep, rename, or remove.

## 2. Confirming a new GraphQL API shows up after creation

After creating a new API for GraphQL item, a developer wants to confirm it appears where expected in the workspace. Listing the items in that workspace and checking for the new display name verifies the item was created successfully and is now visible.

## 3. Paging through a large workspace's GraphQL API items

A workspace with many folders and a large number of items needs its GraphQL APIs enumerated in manageable batches. Using the recursive option together with the continuation token, a caller can page through nested folders and successive result pages until every item has been listed.
