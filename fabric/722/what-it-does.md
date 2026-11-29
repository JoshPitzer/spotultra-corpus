---
plane: Fabric
spotultra_id: "722"
operation_id: Items_Get_Downstream_Relations_(beta)
capability: fabric-items/item-relations/get-downstream-relations
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/relations/downstream?beta=true
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---
# Fabric 722 — Items_Get_Downstream_Relations_(beta)

## Operation

GET `/v1/workspaces/{workspaceId}/items/{itemId}/relations/downstream` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This beta operation returns all items downstream of the specified item — items that depend on it
— including the relation edges between them and the workspaces those items live in. Callers must
set the `beta` query parameter to `true` to invoke it.

## What it returns or changes

The response body carries the downstream relations: the related items, their relation edges, and
the workspaces referenced.

## Who can call it and at what scope

The request is scoped to one workspace and one item within it; the caller must have read
permission on the item. Both user identities and service principal or managed identities are
supported.

## Limitations

This API is part of a Beta release, provided for evaluation and development purposes only, and
is not recommended for production use. The service enforces a rate limit; when exceeded, it
returns HTTP 429 with a `Retry-After` header.
