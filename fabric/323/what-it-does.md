---
plane: Fabric
spotultra_id: "323"
operation_id: Items_UpdateGraphModel
capability: graph/graph-model/update
method: PATCH
path: /v1/workspaces/{workspaceId}/graphModels/{graphModelId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 323 — Items_UpdateGraphModel

## Operation

PATCH `/v1/workspaces/{workspaceId}/graphModels/{graphModelId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation updates the item-level properties of a specific GraphModel, identified by its ID within a workspace. It changes surface metadata — the display name and description shown for the item — without touching the graph model's internal structure, such as its node types, edge types, or data sources.

## What it returns or changes

The request body accepts `displayName` and `description`; either can be supplied to change that property. The display name must follow the naming rules for the item type, and the description has a maximum length of 256 characters. On success, the response returns the updated GraphModel object reflecting the new values.

## Who can call it and at what scope

The effect is scoped to the single GraphModel item identified in the request path, within the specified workspace. The caller must have *read and write* permissions for that GraphModel and needs the `Item.ReadWrite.All` delegated scope. It supports calls made as a signed-in user, and as a service principal or managed identity.

## Limitations

GraphModel is currently a Preview item type. If the specified GraphModel does not exist, the request fails with an ItemNotFound error; a malformed update fails with an InvalidRequest error. The service enforces a rate limit; when exceeded, the response is a 429 with a `Retry-After` header. This operation does not change the graph model's structural definition.
