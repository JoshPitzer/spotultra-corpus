---
plane: Fabric
spotultra_id: "302"
operation_id: Items_UpdateEventstreamDefinition
capability: eventstream/eventstream/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 302 — Items_UpdateEventstreamDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/updateDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation replaces the full public definition of one specific, already-existing eventstream, identified by its ID within a workspace. The update overrides the current definition entirely rather than merging changes into it, and it supports long-running-operation handling since applying a new definition can take time. Updating the definition does not affect the eventstream's sensitivity label.

## What it returns or changes

Tenant state changes for the named eventstream: its internal definition — the structure of sources, transformations, and destinations described by the supplied definition parts — is overwritten with the new payload provided in the request body. The optional `updateMetadata` query parameter controls whether the item's metadata is also updated when it's supplied in the definition's `.platform` file; when true, that metadata is applied, and when false, it is not. On success the response either completes with a 200 status or, for a longer-running update, returns a `Location` header and an `x-ms-operation-id` for tracking progress.

## Who can call it and at what scope

The effect is scoped to the single eventstream named in the request, not tenant-wide: the caller must hold *read and write* permissions on that specific eventstream. The required delegated scope is Eventstream.ReadWrite.All or Item.ReadWrite.All. Both user identities and service principals or managed identities are supported callers.

## Limitations

The update can fail with an OperationNotSupportedForItem error if the operation isn't supported for the requested item, or with a CorruptedPayload error if the supplied definition payload is malformed. Because the update overrides the entire current definition, any part of the previous definition not included in the new payload is lost. The service enforces a rate limit and returns a 429 response with a `Retry-After` header when exceeded.
