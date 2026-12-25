---
plane: Fabric
spotultra_id: "564"
operation_id: Items_GetReflexDefinition
capability: reflexes/reflex/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/reflexes/{reflexId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 564 — Items_GetReflexDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/reflexes/{reflexId}/getDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation retrieves the public definition of one specific Reflex item — the underlying content parts that make up what it monitors and does, as opposed to the item's basic metadata such as its display name or description. The definition is returned as one or more parts (each identified by a file path such as `ReflexEntities.json` or `.platform`), with their content base64-encoded. The item's sensitivity label is explicitly not part of the returned definition.

Retrieving a definition can take time, so this API supports long-running operations: it may return the definition immediately, or accept the request and continue processing in the background, in which case the operation is tracked separately using the returned operation ID.

## What it returns or changes

On synchronous completion (`200 OK`) the response is a `ReflexDefinitionResponse` containing a `definition` object with a `parts` array; each part has a `path`, a base64-encoded `payload`, and a `payloadType`. On asynchronous acceptance (`202 Accepted`) the response instead carries a `Location` header and an `x-ms-operation-id` header for polling. This is a read-only operation: it changes no tenant state. Leave the optional `format` query parameter out: Fabric refuses `json`.

## Who can call it and at what scope

The effect is scoped to the single named Reflex item: the caller must have *read and write* permissions on that specific reflex. The required delegated scopes are Reflex.ReadWrite.All or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

This API is blocked for a Reflex that has an encrypted sensitivity label applied. A `429 Too Many Requests` response is returned if the service rate limit is exceeded, with a `Retry-After` header. The only other documented error code is `OperationNotSupportedForItem`.
