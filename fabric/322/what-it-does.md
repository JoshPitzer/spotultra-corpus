---
plane: Fabric
spotultra_id: "322"
operation_id: Items_GetGraphModel
capability: graph/graph-model/get
method: GET
path: /v1/workspaces/{workspaceId}/graphModels/{graphModelId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 322 — Items_GetGraphModel

## Operation

GET `/v1/workspaces/{workspaceId}/graphModels/{graphModelId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the item-level properties of a single, specific GraphModel, identified by its ID within a workspace. It answers "what is this graph model" — its name, description, and metadata — without requiring the caller to already have that information in hand, and without returning the graph model's internal structure.

## What it returns or changes

The response is a single GraphModel object with `id`, `displayName`, `description`, `type`, `workspaceId`, and `sensitivityLabel` when one is applied. It does not return the graph model's node types, edge types, or data sources — that is the item's definition, retrieved separately.

## Who can call it and at what scope

Results are scoped to the single GraphModel identified in the request path. The caller must have *read* permissions for that specific GraphModel and needs the `Item.Read.All` or `Item.ReadWrite.All` delegated scope. It supports calls made as a signed-in user, and as a service principal or managed identity.

## Limitations

GraphModel is currently a Preview item type. If the specified GraphModel does not exist or the caller cannot access it, the request fails with an ItemNotFound error. The service enforces a rate limit; when exceeded, the response is a 429 with a `Retry-After` header.
