---
plane: Fabric
spotultra_id: "299"
operation_id: Topology_PauseEventstreamSource
capability: eventstream/sources/pause
method: POST
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/sources/{sourceId}/pause
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 299 — Topology_PauseEventstreamSource

## Operation

POST `/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/sources/{sourceId}/pause` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation pauses one specific source within one eventstream — it stops that source from ingesting new events into the eventstream, while leaving the rest of the eventstream's topology (its other sources, operators, and destinations) untouched. It is scoped to exactly the source named by `sourceId`; it does not pause the eventstream as a whole and does not affect any other source or any destination on the same eventstream.

The call takes no request body — it is a simple action against the source identified in the path. On success, the source's runtime status transitions toward a paused state, and the source stops feeding events into the eventstream until it is resumed.

## What it returns or changes

Changes tenant state: the named source stops running and its status moves toward Paused. The 200 OK response carries no response body — the caller learns the pause request was accepted, but must query the source separately (for example, via the get-source operation) to confirm the resulting status.

## Who can call it and at what scope

The effect is scoped to the caller's targeted source within the eventstream the caller has permission on — it is not tenant-wide. The caller must have *read and write* permissions for the eventstream, and the call requires one of the delegated scopes Eventstream.ReadWrite.All or Item.ReadWrite.All. Both users and service principals/managed identities are supported callers.

## Limitations

A source of type `BusinessEvents` cannot be paused this way: the spec says source-level pause/resume is not supported for it. Use Fabric 297 to check a source's `type` first if it is not known.

Beyond that, only the standard Fabric REST API rate limit applies: exceeding the service's rate limit returns a 429 response with a `Retry-After` header indicating how long to wait before retrying. This operation controls only the one source named in the request — it does not pause the eventstream's other sources, its destinations, or the eventstream as a whole.
