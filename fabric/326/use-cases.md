---
plane: Fabric
spotultra_id: "326"
operation_id: Items_Get_Queryable_Graph_Type_(beta)
capability: graph/graph-model/get-queryable-graph-type
method: GET
path: /v1/workspaces/{workspaceId}/graphModels/{graphModelId}/getQueryableGraphType?beta=true
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 326 — Items_Get_Queryable_Graph_Type_(beta)

## 1. Discovering what can be queried before writing a query

Before writing a graph query, an analyst wants to know exactly which node types and edge types exist in a graph model and what properties each carries. Retrieving the queryable graph type returns the current schema, so the query can be written against real node and edge names.

## 2. Building a query-assist tool for a graph model

A team is building a tool that helps users construct graph queries by suggesting valid node types, edge types, and properties. Fetching the queryable graph type gives the tool the live schema to drive its suggestions.

## 3. Understanding how entities connect in a graph model

Someone new to a graph model wants to understand which node types are linked by which edge types, and in which direction. Retrieving the queryable graph type shows each edge type's source and destination node types, making the relationships explicit.
