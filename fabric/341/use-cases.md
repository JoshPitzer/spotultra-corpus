---
plane: Fabric
spotultra_id: "341"
operation_id: Items_GetGraphQuerySetDefinition
capability: graph/graph-queryset/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 341 — Items_GetGraphQuerySetDefinition

## 1. Exporting a graph queryset's query content for backup

Before making risky changes, someone wants a copy of a graph queryset's full definition saved elsewhere. They call this operation to retrieve the definition payload and store it before proceeding.

## 2. Inspecting the GQL behind a saved query

An analyst wants to understand exactly what a colleague's graph queryset is doing under the hood. They call this operation to pull the definition and read the GqlQueryText and node/edge structure of each saved query.

## 3. Migrating a graph queryset's content to another workspace

Someone needs to recreate a graph queryset's exact query content in a different workspace. They call this operation to retrieve the source item's full definition so it can be used to create an equivalent item elsewhere.
