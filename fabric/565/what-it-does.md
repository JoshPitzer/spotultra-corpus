---
plane: Fabric
spotultra_id: "565"
operation_id: Items_UpdateReflexDefinition
capability: reflexes/reflex/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/reflexes/{reflexId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 565 — Items_UpdateReflexDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/reflexes/{reflexId}/updateDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation overrides the definition of one specific, already-existing Reflex item — replacing the underlying content parts that determine what it monitors and does — with a new definition supplied in the request. It requires a `definition` object made up of one or more parts (each with a file path, base64-encoded payload, and payload type). Updating the definition does not affect the item's sensitivity label.

An optional `updateMetadata` flag controls whether, when a `.platform` file is included among the supplied parts, the item's own metadata (such as its display name) is updated to match the metadata in that file. Updating a definition can take time, so this API supports long-running operations: it may complete immediately, or accept the request and continue processing in the background, tracked separately using the returned operation ID.

## What it returns or changes

This is a write operation: it replaces the target Reflex item's definition content entirely with the supplied one. A synchronous success returns `200 OK` with no response body. An asynchronous acceptance returns `202 Accepted` with a `Location` header and an `x-ms-operation-id` header for polling, plus a `Retry-After` header.

## Who can call it and at what scope

The effect is scoped to the single named Reflex item: the caller must have *read and write* permissions on that specific reflex. The required delegated scopes are Reflex.ReadWrite.All or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

A `429 Too Many Requests` response is returned if the service rate limit is exceeded, with a `Retry-After` header. Other documented error codes: `OperationNotSupportedForItem` and `CorruptedPayload` (the supplied payload is corrupted).
