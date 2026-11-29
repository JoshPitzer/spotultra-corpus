---
plane: Fabric
spotultra_id: "295"
operation_id: Topology_PauseEventstream
capability: eventstream/topology/pause
method: POST
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/pause
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 295 — Topology_PauseEventstream

## Operation

POST `/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/pause` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation pauses one eventstream in a Fabric workspace. It runs against a single eventstream identified by `workspaceId` and `eventstreamId`, and it pauses running all supported sources and destinations of that eventstream — data stops flowing through the whole topology, not just one node.

The request carries no body: the caller only identifies which eventstream to pause. A successful call returns a plain 200 status with no response payload, confirming the pause request completed.

## What it returns or changes

The call changes the running state of the identified eventstream's supported sources and destinations, moving them out of a running state so data stops flowing. It does not return topology details, source or destination data, or any other content — a successful response is simply a 200 with no body.

## Who can call it and at what scope

The effect is scoped to the single eventstream identified in the path, within its workspace — not tenant-wide. The caller must have read and write permissions for the eventstream, and needs one of the delegated scopes Eventstream.ReadWrite.All or Item.ReadWrite.All. Both user identities and service principal or managed identities are supported.

## Limitations

The service enforces a rate limit; when exceeded it returns a 429 response with a `Retry-After` header indicating how long to wait. If the eventstream cannot be found, the call returns an ItemNotFound error. No plan restrictions or preview/beta flags are stated for this operation.
