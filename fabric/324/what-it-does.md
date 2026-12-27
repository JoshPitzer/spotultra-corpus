---
plane: Fabric
spotultra_id: "324"
operation_id: Items_Execute_Query_(beta)
capability: graph/graph-model/execute-query
method: POST
path: /v1/workspaces/{workspaceId}/graphModels/{graphModelId}/executeQuery?beta=true
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 324 — Items_Execute_Query_(beta)

## Operation

POST `/v1/workspaces/{workspaceId}/graphModels/{graphModelId}/executeQuery?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation runs a query against the data inside a specific graph model and returns the query results. The query is written in a graph query language (GQL) and can match nodes and edges, filter on their properties, and shape the returned output — for example, matching a node label and returning its properties as JSON. This is how the graph's actual data is read, as distinct from reading the graph model item's own metadata or structural definition.

## What it returns or changes

The request body carries the `query` string to execute. The response is query execution results in JSON format: a `status` block describing completion, and a `result` block containing the shape of the returned data (for example, `kind: TABLE`), its `columns`, and the matching `data` rows. This operation does not change the graph model's stored data or definition; it reads and returns query results.

## Who can call it and at what scope

Results reflect the data within the specific graph model identified in the request path, inside the specified workspace. The caller must have at least a *viewer* workspace role and needs the `Workspace.Read.All` or `Workspace.ReadWrite.All` delegated scope. It supports calls made as a signed-in user, and as a service principal or managed identity.

## Limitations

GraphModel is currently a Preview item type, and this specific operation is part of a Beta release "provided for evaluation and development purposes only" and "not recommended for production use." It may change based on feedback. Callers must set the `beta` query parameter to `true` to access it; the older `preview` parameter name is still accepted and behaves the same way. This API supports pagination. The service enforces a rate limit; when exceeded, the response is a 429 with a `Retry-After` header. A query against an item that doesn't support this operation, or a corrupted request payload, results in an error.
