---
plane: Fabric
spotultra_id: "651"
operation_id: Items_UpdateVariableLibraryDefinition
capability: variable-libraries/variable-library/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 651 — Items_UpdateVariableLibraryDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}/updateDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation overrides the public definition — the actual content — of one variable library in a workspace, replacing its variables, value sets, and settings with the definition supplied in the request body. The caller submits a `definition` object made up of parts (for example `variables.json`, one or more files under `valueSets/`, `settings.json`, and optionally `.platform`), each carrying its file path, a base64-encoded payload, and a payload type. An optional `updateMetadata` query parameter controls whether, when a `.platform` file is included in the submitted definition, the item's own metadata (such as its display name and description) is updated from that file's contents. Updating the definition does not affect the library's sensitivity label. Because applying a new definition can take time, the operation supports long-running-operation handling: instead of completing immediately, the service can accept the request and let the caller poll for completion.

## What it returns or changes

This is a write: it replaces the entire content of the specified variable library with the submitted definition. A successful synchronous call returns 200 with no response body. If the update is still being applied when the initial response is sent, the service instead returns 202 Accepted with a `Location` and `x-ms-operation-id` for tracking completion. When `updateMetadata` is set to true and a `.platform` file is present in the submitted definition, the library's item-level metadata is updated to match that file as part of the same call.

## Who can call it and at what scope

The change is scoped to the single variable library identified in the path, not tenant-wide: the caller must have *read and write* permission on that variable library. The required delegated scope is VariableLibrary.ReadWrite.All or Item.ReadWrite.All. The operation supports user identities as well as service principal and managed identities.

## Limitations

The service enforces a rate limit; when exceeded, it returns a 429 response with a `Retry-After` header indicating how long to wait before retrying. Because the operation is a long-running operation, a request can come back as 202 Accepted rather than completing synchronously. A CorruptedPayload error is returned if the submitted payload is corrupted, and an OperationNotSupportedForItem error is returned when the operation is not supported for the requested item.
