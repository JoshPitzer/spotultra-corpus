---
plane: Fabric
spotultra_id: "294"
operation_id: Items_GetEventstreamDefinition
capability: eventstream/eventstream/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 294 — Items_GetEventstreamDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/getDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation retrieves the full public definition of one specific eventstream, identified by its ID within a workspace — the internal configuration that describes the item's structure, distinct from the surface-level properties (display name, description) that a plain get returns. It supports long-running-operation handling, so retrieving the definition may complete immediately or be accepted for asynchronous processing. When the definition is retrieved, its sensitivity label is not included as part of the returned definition payload.

## What it returns or changes

The response contains the eventstream's definition, made up of a list of definition parts, each with a path, a base64-encoded payload, and a payload type. The optional `format` query parameter controls the format in which the public definition is returned. On acceptance rather than immediate completion, the response instead returns a `Location` header and an `x-ms-operation-id` for tracking the retrieval as a long-running operation.

## Who can call it and at what scope

The result is scoped to the single eventstream named in the request, not tenant-wide: the caller must hold *read and write* permissions on that specific eventstream. The required delegated scope is Eventstream.ReadWrite.All or Item.ReadWrite.All. Both user identities and service principals or managed identities are supported callers.

## Limitations

This operation is blocked for an eventstream that carries an encrypted sensitivity label. It can also return an OperationNotSupportedForItem error if the operation isn't supported for the requested item. The service enforces a rate limit and returns a 429 response with a `Retry-After` header when exceeded.
