---
plane: Fabric
spotultra_id: "288"
operation_id: Items_GetEventstream
capability: eventstream/eventstream/get
method: GET
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 288 — Items_GetEventstream

## Operation

GET `/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the current properties of one specific eventstream, identified by its ID within a workspace. It is a read-only lookup: given a workspace ID and an eventstream ID, it returns that single item's metadata, rather than a list of items or the item's internal definition.

## What it returns or changes

The response is a single eventstream object carrying its ID, display name, description, item type, workspace ID, folder ID, applied tags, default identity, and sensitivity label. There are no optional parameters beyond the required path identifiers, so the response always represents the complete current state of that item's properties.

## Who can call it and at what scope

The result is scoped to the single eventstream named in the request, not tenant-wide: the caller must hold *read* permissions on that specific eventstream. The required delegated scope is Eventstream.Read.All, Eventstream.ReadWrite.All, Item.Read.All, or Item.ReadWrite.All. Both user identities and service principals or managed identities are supported callers.

## Limitations

The call fails with an ItemNotFound error if the specified eventstream does not exist or is not accessible to the caller. The service enforces a rate limit and returns a 429 response with a `Retry-After` header when exceeded.
