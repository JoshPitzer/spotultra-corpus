---
plane: Fabric
spotultra_id: "383"
operation_id: Items_UpdateItemDefinition
capability: fabric-items/item/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 383 — Items_UpdateItemDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/items/{itemId}/updateDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation overwrites the full definition of a specific existing item — replacing its underlying files and content with a new set supplied in the request. It's supported across the item types this API covers. Because applying a new definition can take time, this operation supports long-running operations: the service may complete synchronously, or accept the request and let the caller poll for completion.

## What it returns or changes

The caller supplies a `definition` object made up of one or more parts, each with a `path`, a `payload` (inline-base64 encoded content), and a `payloadType`; this replaces the item's existing definition entirely. If the definition includes a `.platform` file and the optional `updateMetadata` query parameter is set to `true`, the item's metadata is also updated from that file's contents. Updating the definition does not affect the item's sensitivity label. On success the response body is empty (`200`), or, if the update is still processing, the response accepts the request and returns a `Location` header, an `x-ms-operation-id`, and a `Retry-After` interval for polling.

## Who can call it and at what scope

The change is scoped to the single named item, not the workspace or tenant. The caller must have *read and write* permissions for the item. The required delegated scope is the generic `Item.ReadWrite.All` or a type-specific scope such as `Notebook.ReadWrite.All`. User identities are always supported; service principals and managed identities are supported when the specific item type supports them.

## Limitations

The supplied definition payload must be well-formed; a corrupted payload is rejected. Some operations aren't supported for every item type. The service also enforces a rate limit, returning a `Retry-After` header on `429` responses.
