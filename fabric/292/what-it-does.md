---
plane: Fabric
spotultra_id: "292"
operation_id: Topology_PauseEventstreamDestination
capability: eventstream/destinations/pause
method: POST
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/destinations/{destinationId}/pause
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 292 — Topology_PauseEventstreamDestination

## Operation

POST `/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/destinations/{destinationId}/pause` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation pauses one specific destination within one eventstream — it stops that destination from writing incoming events onward, while leaving the rest of the eventstream's topology (its other sources, operators, and destinations) untouched. It is scoped to exactly the destination named by `destinationId`; it does not pause the eventstream as a whole and does not affect any other destination or any source on the same eventstream.

The call takes no request body — it is a simple action against the destination identified in the path. On success, the destination's runtime status transitions toward a paused state, and the destination stops delivering events to its target (for example, a Lakehouse table or Eventhouse database) until it is resumed.

## What it returns or changes

Changes tenant state: the named destination stops running and its status moves toward Paused. The 200 OK response carries no response body — the caller learns the pause request was accepted, but must query the destination separately (for example, via the get-destination operation) to confirm the resulting status.

## Who can call it and at what scope

The effect is scoped to the caller's targeted destination within the eventstream the caller has permission on — it is not tenant-wide. The caller must have *read and write* permissions for the eventstream, and the call requires one of the delegated scopes Eventstream.ReadWrite.All or Item.ReadWrite.All. Both users and service principals/managed identities are supported callers.

## Limitations

CustomEndpoint destinations are not supported by this action. Select an eligible destination from the eventstream topology; readiness conflicts are separate from destination-type eligibility.

None stated beyond the standard Fabric REST API rate limit: exceeding the service's rate limit returns a 429 response with a `Retry-After` header indicating how long to wait before retrying. This operation controls only the one destination named in the request — it does not pause the eventstream's other destinations, its sources, or the eventstream as a whole.
