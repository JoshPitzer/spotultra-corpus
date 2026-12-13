---
plane: Fabric
spotultra_id: "300"
operation_id: Topology_ResumeEventstreamSource
capability: eventstream/sources/resume
method: POST
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/sources/{sourceId}/resume
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 300 — Topology_ResumeEventstreamSource

## Operation

POST `/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/sources/{sourceId}/resume` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation resumes data flow through one specific source within one eventstream that had previously been paused. It targets exactly the source named by `sourceId` and does not affect any other source or any destination on the same eventstream — it restarts only that one input.

The caller must supply a request body specifying `startType`, which controls where the resumed source picks up: `Now` starts fresh from the current point, `WhenLastStopped` resumes from where the source left off when it was paused, and `CustomTime` resumes from a caller-specified UTC timestamp supplied in `customStartDateTime`. This lets the caller control whether events that occurred while the source was paused are backfilled or skipped.

## What it returns or changes

Changes tenant state: the named source's runtime status transitions toward a running state and it resumes ingesting events into the eventstream. The 200 OK response carries no response body — the caller learns the resume request was accepted, but must query the source separately to confirm the resulting status. The request body's `startType` determines the resume point: `Now`, `WhenLastStopped`, or a `customStartDateTime` when `startType` is `CustomTime`.

## Who can call it and at what scope

The effect is scoped to the caller's targeted source within the eventstream the caller has permission on — it is not tenant-wide. The caller must have *read and write* permissions for the eventstream, and the call requires one of the delegated scopes Eventstream.ReadWrite.All or Item.ReadWrite.All. Both users and service principals/managed identities are supported callers.

## Limitations

A source of type `BusinessEvents` cannot be resumed this way: the spec says source-level pause/resume is not supported for it. Use Fabric 297 to check a source's `type` first if it is not known.

Beyond that, only the standard Fabric REST API rate limit applies: exceeding the service's rate limit returns a 429 response with a `Retry-After` header indicating how long to wait before retrying. This operation controls only the one source named in the request — it does not resume the eventstream's other sources, its destinations, or the eventstream as a whole.
