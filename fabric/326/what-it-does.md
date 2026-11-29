---
plane: Fabric
spotultra_id: "326"
operation_id: Items_Get_Queryable_Graph_Type_(beta)
capability: graph/graph-model/get-queryable-graph-type
method: GET
path: /v1/workspaces/{workspaceId}/graphModels/{graphModelId}/getQueryableGraphType?beta=true
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 326 — Items_Get_Queryable_Graph_Type_(beta)

## Operation

GET `/v1/workspaces/{workspaceId}/graphModels/{graphModelId}/getQueryableGraphType?beta=true` — fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the current queryable graph type for a specific graph model — the schema of node types and edge types that queries can be written against right now. Each node type is described by its alias, labels, primary key properties, and full property list; each edge type is described by its alias, labels, properties, and the source and destination node types it connects. This is the shape a caller needs to know before writing a query, distinct from the graph model's full authored definition (which also includes data sources and styling) and distinct from the actual graph data itself.

## What it returns or changes

The response is a `GraphType` object containing `nodeTypes` and `edgeTypes` arrays describing the graph's current queryable schema. It does not return graph data, and it does not change anything.

## Who can call it and at what scope

Results reflect the schema of the single graph model identified in the request path, within the specified workspace. The caller must have at least a *viewer* workspace role and *read* permissions for the specific graph model, and needs the `Workspace.Read.All` or `Workspace.ReadWrite.All` delegated scope. It supports calls made as a signed-in user, and as a service principal or managed identity.

## Limitations

GraphModel is currently a Preview item type, and this specific operation is part of a Beta release "provided for evaluation and development purposes only" and "not recommended for production use." It may change based on feedback. Callers must set the `beta` query parameter to `true` to access it; the older `preview` parameter name is still accepted and behaves the same way. This API supports pagination. If the specified graph model does not exist, the request fails with an ItemNotFound error. The service enforces a rate limit; when exceeded, the response is a 429 with a `Retry-After` header.
