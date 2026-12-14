---
plane: Fabric
spotultra_id: "293"
operation_id: Topology_ResumeEventstreamDestination
capability: eventstream/destinations/resume
method: POST
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/destinations/{destinationId}/resume
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 293 — Topology_ResumeEventstreamDestination

## Operation

POST `/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/destinations/{destinationId}/resume` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation resumes data flow into one specific destination within one eventstream that had previously been paused. It targets exactly the destination named by `destinationId` and does not affect any other destination or any source on the same eventstream — it restarts only that one endpoint.

The caller must supply a request body specifying `startType`, which controls where the resumed destination picks up: `Now` starts fresh from the current point, `WhenLastStopped` resumes from where the destination left off when it was paused, and `CustomTime` resumes from a caller-specified UTC timestamp supplied in `customStartDateTime`. This lets the caller control whether any events that arrived while the destination was paused are backfilled or skipped.

## What it returns or changes

Changes tenant state: the named destination's runtime status transitions toward a running state and it resumes writing events to its target. The 200 OK response carries no response body — the caller learns the resume request was accepted, but must query the destination separately to confirm the resulting status. The request body's `startType` determines the resume point: `Now`, `WhenLastStopped`, or a `customStartDateTime` when `startType` is `CustomTime`.

## Who can call it and at what scope

The effect is scoped to the caller's targeted destination within the eventstream the caller has permission on — it is not tenant-wide. The caller must have *read and write* permissions for the eventstream, and the call requires one of the delegated scopes Eventstream.ReadWrite.All or Item.ReadWrite.All. Both users and service principals/managed identities are supported callers.

## Limitations

CustomEndpoint destinations are not supported by this action. Select an eligible destination from the eventstream topology; readiness conflicts are separate from destination-type eligibility.

None stated beyond the standard Fabric REST API rate limit: exceeding the service's rate limit returns a 429 response with a `Retry-After` header indicating how long to wait before retrying. This operation controls only the one destination named in the request — it does not resume the eventstream's other destinations, its sources, or the eventstream as a whole.
