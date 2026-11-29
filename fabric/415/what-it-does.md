---
plane: Fabric
spotultra_id: "415"
operation_id: Items_GetLakehouseDefinition
capability: lakehouse/lakehouse/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 415 — Items_GetLakehouseDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/getDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Returns the public definition of one specific, already-existing lakehouse, identified by its ID, within a specified workspace. The definition is the full underlying configuration of the lakehouse — its part files, such as `lakehouse.metadata.json`, `shortcuts.metadata.json`, `data-access-roles.json`, `alm.settings.json`, and `.platform` — each returned as a path, a base64-encoded payload, and a payload type. This is a deeper, more complete artifact than the lakehouse's summary properties; it captures the lakehouse's shortcuts, data access roles, and platform metadata as a portable definition. The sensitivity label applied to the lakehouse is explicitly not part of the returned definition. This is a long-running operation: retrieving the definition can take time, so the service may return it immediately or accept the request and continue asynchronously.

## What it returns or changes

On immediate success, returns a `LakehouseDefinitionResponse` containing a `definition` object with a `format` and a `parts` array, where each part has a `path`, a `payload` (base64), and a `payloadType`. When retrieval takes longer, the service instead returns an accepted response with a `Location` header pointing at the operation status, an `x-ms-operation-id` for tracking, and a `Retry-After` interval. The optional `format` query parameter selects the format of the returned definition. This operation reads and returns state; it does not change the lakehouse.

## Who can call it and at what scope

The result is scoped to the single lakehouse named in the request. The caller must hold *read and write* permissions for the lakehouse, and must present the delegated scope `Lakehouse.ReadWrite.All` or `Item.ReadWrite.All` — note that, unlike the plain get-properties operation, retrieving the definition requires read-and-write permission and a read-write delegated scope, not a read-only one. Both user identities and service principals or managed identities are supported.

## Limitations

This API is blocked for a lakehouse that has an encrypted sensitivity label. Requesting the definition for an item that doesn't support the operation returns `OperationNotSupportedForItem`. The service enforces a rate limit and returns a `Retry-After` header on a 429 response when it is exceeded.
