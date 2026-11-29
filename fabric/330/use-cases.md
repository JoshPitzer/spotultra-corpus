---
plane: Fabric
spotultra_id: "330"
operation_id: Items_CreateGraphQLApi
capability: graphql-api/graphql-api/create
method: POST
path: /v1/workspaces/{workspaceId}/graphQLApis
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 330 — Items_CreateGraphQLApi

## 1. Setting up a new GraphQL endpoint for a workspace

A team building a data access layer wants a dedicated API for GraphQL item in their Fabric workspace. Creating the item establishes the endpoint and its identity in the workspace so it can be configured and used going forward.

## 2. Creating a GraphQL API item with its schema already in place

A developer has an existing GraphQL schema ready and wants to create the API for GraphQL item and load that schema in one step, rather than creating an empty item and updating it afterward. Supplying the definition at creation time accomplishes both at once.

## 3. Provisioning workspace items as part of an environment setup

An engineer standing up a new workspace as part of a repeatable environment template needs to add a GraphQL API item to it, placed in a specific folder and given a display name and description that match the template's conventions.
