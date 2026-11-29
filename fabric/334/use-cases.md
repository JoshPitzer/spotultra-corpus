---
plane: Fabric
spotultra_id: "334"
operation_id: Items_GetGraphQLApiDefinition
capability: graphql-api/graphql-api/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/graphQLApis/{graphQLApiId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 334 — Items_GetGraphQLApiDefinition

## 1. Backing up a GraphQL API's schema

A team wants a point-in-time copy of a GraphQL API item's underlying schema before making changes elsewhere. Retrieving the definition returns the current schema content so it can be saved externally.

## 2. Reviewing a GraphQL API's schema content

A reviewer wants to inspect the actual GraphQL schema behind an API for GraphQL item as part of a design or security review. Retrieving the definition surfaces the schema's parts so they can be examined.

## 3. Migrating a GraphQL API's schema to another workspace

An engineer moving a GraphQL API item's design to a different workspace needs to read the source item's current definition first, so it can be recreated or applied elsewhere.
