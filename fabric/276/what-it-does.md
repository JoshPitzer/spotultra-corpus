---
plane: Fabric
spotultra_id: "276"
operation_id: Items_GetEventSchemaSetDefinition
capability: event-schema-sets/event-schema-set/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/eventSchemaSets/{eventSchemaSetId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 276 — Items_GetEventSchemaSetDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/eventSchemaSets/{eventSchemaSetId}/getDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation retrieves the full public definition of a specific, already-existing EventSchemaSet item, identified by its ID, within the specified workspace. Rather than the item's summary metadata (display name, description, and so on), the definition is the underlying content of the item itself, expressed as a set of file parts. The operation is invoked with POST rather than GET, and it supports long running operations, since retrieving a definition can take time. The sensitivity label applied to the item is not part of the returned definition.

## What it returns or changes

The response is an `EventSchemaSetDefinitionResponse` containing a `definition` (`EventSchemaSetPublicDefinition`), which has a `format` and a `parts` array. Each part is an `EventSchemaSetPublicDefinitionPart` with a `path` (the file's location within the definition), a `payload` (the file's content), and a `payloadType` (such as `InlineBase64`). An optional `format` query parameter can specify the format of the returned public definition. If retrieval takes longer than the synchronous response window, a 202 response is returned instead, with `Location` and `x-ms-operation-id` headers for tracking the operation, plus a `Retry-After` header. This operation does not itself change the item; it reads and returns the item's current definition content.

## Who can call it and at what scope

This operation's effect is scoped to the specific item within the workspace identified in the request, not tenant-wide: the caller must have read and write permissions for the workspace role. The required delegated scope is Item.ReadWrite.All. Supported identities are user accounts; service principals and managed identities are not supported for this operation.

## Limitations

This API is part of a Preview release. It supports long running operations, so the response may not be synchronous. The sensitivity label is not included in the returned definition. A 429 response includes a `Retry-After` header. The `OperationNotSupportedForItem` error can occur if the operation isn't supported for the requested item.
