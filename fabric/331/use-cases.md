---
plane: Fabric
spotultra_id: "331"
operation_id: Items_DeleteGraphQLApi
capability: graphql-api/graphql-api/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/graphQLApis/{graphQLApiId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 331 — Items_DeleteGraphQLApi

## 1. Removing an obsolete GraphQL API

A team retires a GraphQL endpoint that's no longer used by any application. Deleting the API for GraphQL item removes it from the workspace so it no longer appears in listings or consumes a workspace item slot.

## 2. Cleaning up a test or mistakenly created item

A developer created a GraphQL API item by mistake, or as part of a short-lived test, and wants it gone. Deleting the item, soft-deleted by default, removes it while leaving open the possibility of recovery if needed.

## 3. Permanently deleting a decommissioned GraphQL endpoint

An organization decommissioning a GraphQL endpoint for compliance or storage reasons needs the item gone beyond recovery. Setting `hardDelete` to true when deleting the item ensures it is permanently removed and cannot be restored.
