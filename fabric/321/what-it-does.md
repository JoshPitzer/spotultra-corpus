---
plane: Fabric
spotultra_id: "321"
operation_id: Items_DeleteGraphModel
capability: graph/graph-model/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/graphModels/{graphModelId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 321 — Items_DeleteGraphModel

## Operation

DELETE `/v1/workspaces/{workspaceId}/graphModels/{graphModelId}` — fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation deletes a specific GraphModel item, identified by its ID, from a specified Fabric workspace. By default, if the GraphModel item type supports it, the deletion is soft: the item is removed but can potentially be recovered. When the caller explicitly requests a hard delete, the item is permanently removed and cannot be recovered.

## What it returns or changes

The operation removes the identified GraphModel from the workspace. A successful call returns a 200 OK with no body. The `hardDelete` parameter changes the nature of the deletion: `true` permanently and irrecoverably deletes the item, while `false` or omitting the parameter performs a soft delete when the item type supports it.

## Who can call it and at what scope

The effect is scoped to the single GraphModel item identified in the request path, within the specified workspace. The caller must have *write* permissions for that GraphModel and needs the `Item.ReadWrite.All` delegated scope. It supports calls made as a signed-in user, and as a service principal or managed identity.

## Limitations

GraphModel is currently a Preview item type. Soft deletion may not be available or supported for this item type, may be disabled by the tenant admin, or may be blocked because the item or its parent item is in an invalid state for soft deletion — in any of these cases the request fails with the corresponding error code. The service enforces a rate limit; when exceeded, the response is a 429 with a `Retry-After` header.
