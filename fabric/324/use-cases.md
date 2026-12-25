---
plane: Fabric
spotultra_id: "324"
operation_id: Items_Execute_Query_(beta)
capability: graph/graph-model/execute-query
method: POST
path: /v1/workspaces/{workspaceId}/graphModels/{graphModelId}/executeQuery?beta=true
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 324 — Items_Execute_Query_(beta)

## 1. Exploring connected data in a graph model

An analyst wants to see how entities are related within a graph model — for instance, finding all nodes of a particular type and the properties attached to them. Running a match query against the graph model returns those nodes as structured JSON results.

## 2. Testing a graph query before building it into an application

A developer is preparing a query that an application will run repeatedly against a graph model and wants to validate the query's syntax and results first. Executing the query directly against the graph model shows what it returns before it's wired into the application.

## 3. Pulling query results into a report

A team wants to pull specific connected data — for example, relationships between two types of entities — out of a graph model to feed into a downstream report or dashboard. Running the appropriate query returns the matching rows in JSON, ready to be consumed.
