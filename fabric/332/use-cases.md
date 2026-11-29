---
plane: Fabric
spotultra_id: "332"
operation_id: Items_GetGraphQLApi
capability: graphql-api/graphql-api/get
method: GET
path: /v1/workspaces/{workspaceId}/graphQLApis/{graphQLApiId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 332 — Items_GetGraphQLApi

## 1. Looking up a known GraphQL API's current details

An application needs to display the current name, description, or sensitivity label of a specific GraphQL API item whose ID it already has stored. Retrieving the item by ID returns its up-to-date properties in a single call.

## 2. Verifying an item exists before acting on it

Before deleting or updating a GraphQL API item, a script checks that the item is still present by requesting its properties. A successful response confirms the item exists; an ItemNotFound error signals that it doesn't.

## 3. Confirming a change took effect

After renaming a GraphQL API item or updating its description, a caller retrieves the item again to confirm the new values are reflected in the workspace.
