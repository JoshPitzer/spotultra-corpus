---
plane: Fabric
spotultra_id: "283"
operation_id: Items_GetEventhouseDefinition
capability: eventhouse/eventhouse/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/eventhouses/{eventhouseId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 283 — Items_GetEventhouseDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/eventhouses/{eventhouseId}/getDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation retrieves the full public definition of a specific eventhouse, identified by its item ID within a workspace. Where retrieving an eventhouse's properties returns its display name, description, and endpoints, this call instead returns the underlying definition structure of the item itself — the set of parts that make up its configuration, each carrying a path, an encoded payload, and a payload type. This is useful for capturing an eventhouse's exact configuration, for example to move or reproduce it elsewhere.

Because assembling the definition can take time, this is a long-running operation: the API may respond immediately with the definition, or it may respond that retrieval has been accepted and is still in progress, giving the caller a way to track completion.

## What it returns or changes

The response returns an `EventhouseDefinitionResponse` whose `definition` field holds a list of `parts`. Each part carries a `path` identifying which piece of the definition it represents, a base64-encoded `payload`, and a `payloadType` describing how that payload is encoded. An optional `format` query parameter lets the caller request the definition in a particular format. This is a read operation over the eventhouse's definition content — although it uses the HTTP POST method, per the specification it does not change tenant state; a 202 response means the retrieval itself is still in progress rather than that any change is being applied.

## Who can call it and at what scope

The result is scoped to the single eventhouse named in the request, within the workspace named in the request — it is not a tenant-wide read. The caller must have *read and write* permissions for the eventhouse, and the request must carry the Eventhouse.ReadWrite.All or Item.ReadWrite.All delegated scope. Both user identities and service principals or managed identities are supported.

## Limitations

The endpoint is subject to the service's rate limiting: exceeding it returns a 429 response with a `Retry-After` header. The call fails with an OperationNotSupportedForItem error if retrieving a definition isn't supported for the requested item. Because retrieval is a long-running operation, a 202 response requires polling the operation status before the definition is available.
