---
plane: Fabric
spotultra_id: "289"
operation_id: Items_UpdateEventstream
capability: eventstream/eventstream/update
method: PATCH
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 289 — Items_UpdateEventstream

## Operation

PATCH `/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation updates the top-level properties of one specific, already-existing eventstream, identified by its ID within a workspace. It changes surface-level metadata — the item's display name and description — rather than its internal configuration of sources, destinations, or transformations.

## What it returns or changes

Tenant state changes for the named eventstream: its `displayName` and/or `description` are updated to the supplied values. Both fields are optional in the request body, so a caller can change just one without touching the other. The display name must follow the naming rules for the item type. On success the response returns the eventstream's updated properties, including ID, display name, description, item type, workspace ID, folder ID, tags, default identity, and sensitivity label.

## Who can call it and at what scope

The effect is scoped to the single eventstream named in the request, not tenant-wide: the caller must hold *read and write* permissions on that specific eventstream. The required delegated scope is Eventstream.ReadWrite.All or Item.ReadWrite.All. Both user identities and service principals or managed identities are supported callers.

## Limitations

The update fails with an ItemNotFound error if the specified eventstream does not exist, or with an InvalidRequest error if the update itself is invalid — for example, an unacceptable display name. The description is capped at 256 characters. The service enforces a rate limit and returns a 429 response with a `Retry-After` header when exceeded.
