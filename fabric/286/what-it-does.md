---
plane: Fabric
spotultra_id: "286"
operation_id: Items_CreateEventstream
capability: eventstream/eventstream/create
method: POST
path: /v1/workspaces/{workspaceId}/eventstreams
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 286 — Items_CreateEventstream

## Operation

POST `/v1/workspaces/{workspaceId}/eventstreams` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation provisions a brand-new eventstream item in a specified Fabric workspace. At minimum it requires a display name; the eventstream can optionally be created with a description, placed in a specific folder, given a sensitivity label, and seeded with a full public definition (the internal configuration of sources, destinations, and transformations) in the same call rather than left empty.

Because provisioning an eventstream can take time, the operation supports long-running-operation (LRO) handling: the service may return the created item immediately, or accept the request and report that provisioning is in progress.

## What it returns or changes

On success this creates a new eventstream item in the target workspace, and tenant state changes accordingly — a new item now exists where none did before. A synchronous success returns the new eventstream's properties, including its assigned ID, display name, description, item type, workspace ID, and sensitivity label. An asynchronous acceptance returns a `Location` header and an `x-ms-operation-id` for tracking the provisioning operation. The optional `definition` parameter determines whether the eventstream is created empty or pre-populated with a public definition; `folderId` determines which workspace folder the new item lands in (the workspace root if omitted); `sensitivityLabelSettings` determines whether and how a sensitivity label is applied at creation.

## Who can call it and at what scope

The effect is scoped to the single workspace named in the request, not tenant-wide: the caller must hold a *contributor* workspace role on that workspace to create an item in it. The required delegated scope is Eventstream.ReadWrite.All or Item.ReadWrite.All. Both user identities and service principals or managed identities are supported callers.

## Limitations

The workspace must be on a supported Fabric capacity for the creation to succeed. Creation fails if the requested display name is already in use in the workspace, if the workspace's item limit has been reached, or if a supplied definition payload is corrupted. The service enforces a rate limit and returns a 429 response with a `Retry-After` header when exceeded.
