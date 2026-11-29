---
plane: Fabric
spotultra_id: "277"
operation_id: Items_UpdateEventSchemaSetDefinition
capability: event-schema-sets/event-schema-set/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/eventSchemaSets/{eventSchemaSetId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 277 — Items_UpdateEventSchemaSetDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/eventSchemaSets/{eventSchemaSetId}/updateDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation overrides the full public definition of a specific, already-existing EventSchemaSet item, identified by its ID, within the specified workspace. Rather than changing the item's summary metadata (display name or description), this call replaces the item's underlying content — its set of file parts — with the definition supplied in the request. It supports long running operations, since applying a new definition can take time. Updating the definition does not affect the item's sensitivity label.

## What it returns or changes

The request body requires a `definition` (`EventSchemaSetPublicDefinition`), consisting of a `format` and a `parts` array; each part has a `path`, a `payload`, and a `payloadType` (such as `InlineBase64`). Supplying this replaces the targeted EventSchemaSet's existing definition with the new one. An optional `updateMetadata` query parameter, when set to true and a `.platform` file is included among the parts, also updates the item's metadata using the metadata found in that `.platform` file. A successful synchronous response (200) has no response body; if the update takes longer, a 202 response is returned instead, with `Location` and `x-ms-operation-id` headers for tracking the operation, plus a `Retry-After` header.

## Who can call it and at what scope

This operation's effect is scoped to the specific item within the workspace identified in the request, not tenant-wide: the caller must have read and write permissions for the workspace role. The required delegated scope is Item.ReadWrite.All. Supported identities are user accounts; service principals and managed identities are not supported for this operation.

## Limitations

This API is part of a Preview release. It supports long running operations, so the update may not complete synchronously. Updating the definition does not affect the item's sensitivity label. A 429 response includes a `Retry-After` header. Errors include `OperationNotSupportedForItem` (the operation isn't supported for the requested item) and `CorruptedPayload` (the supplied definition payload is corrupted).
