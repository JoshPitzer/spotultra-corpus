---
plane: Fabric
spotultra_id: "427"
operation_id: Items_UpdateLakehouseDefinition
capability: lakehouse/lakehouse/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 427 — Items_UpdateLakehouseDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/updateDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Overrides the public definition of one specific, already-existing lakehouse, identified by its ID, within a specified workspace. The caller supplies a complete replacement definition — a set of part files such as `lakehouse.metadata.json`, `shortcuts.metadata.json`, `data-access-roles.json`, `alm.settings.json`, and `.platform`, each as a path, a base64-encoded payload, and a payload type — and the service replaces the lakehouse's existing definition with it. Updating the definition does not affect the lakehouse's sensitivity label. This is a long-running operation: applying a new definition can take time, so the service may complete it immediately or accept the request and continue asynchronously.

## What it returns or changes

Overwrites the target lakehouse's underlying definition — its shortcuts, data access roles, and platform metadata — with the definition supplied in the request. On immediate success, the response is the updated `Lakehouse` item: `id`, `displayName`, `description`, `type`, and `workspaceId`. When the update takes longer, the service instead returns an accepted response with a `Location` header pointing at the operation status, an `x-ms-operation-id` for tracking, and a `Retry-After` interval. The required `definition` body field carries the full replacement definition; the optional `updateMetadata` query parameter, when true and a `.platform` file is included, also applies the metadata (such as display name and description) found in that file to the item.

## Who can call it and at what scope

The effect is scoped to the single lakehouse named in the request — only that lakehouse's definition is overwritten, never any other lakehouse. The caller must hold *read and write* permissions for the lakehouse, and must present the delegated scope `Lakehouse.ReadWrite.All` or `Item.ReadWrite.All`. Both user identities and service principals or managed identities are supported.

## Limitations

Requesting this operation for an item that doesn't support it returns `OperationNotSupportedForItem`; a malformed definition payload returns `CorruptedPayload`. The service enforces a rate limit and returns a `Retry-After` header on a 429 response when it is exceeded.
