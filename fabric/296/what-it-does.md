---
plane: Fabric
spotultra_id: "296"
operation_id: Topology_ResumeEventstream
capability: eventstream/topology/resume
method: POST
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/resume
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 296 — Topology_ResumeEventstream

## Operation

POST `/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/resume` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation resumes one previously-paused eventstream in a Fabric workspace, identified by `workspaceId` and `eventstreamId`. It resumes running all supported sources and destinations of that eventstream, so data flow through the whole topology starts again.

The caller must supply a request body specifying how the data source should start: `startType` set to `Now` (start immediately), `WhenLastStopped` (pick up from when it was last stopped), or `CustomTime` (start from a specific point supplied via `customStartDateTime`, in UTC). A successful call returns a plain 200 status with no response payload.

## What it returns or changes

The call changes the running state of the identified eventstream's supported sources and destinations, moving them back into a running state so data resumes flowing. The `startType` parameter controls where processing resumes from — immediately, from the last stop point, or from a caller-specified UTC timestamp via `customStartDateTime`. A successful response is a 200 with no body.

## Who can call it and at what scope

The effect is scoped to the single eventstream identified in the path, within its workspace — not tenant-wide. The caller must have read and write permissions for the eventstream, and needs one of the delegated scopes Eventstream.ReadWrite.All or Item.ReadWrite.All. Both user identities and service principal or managed identities are supported.

## Limitations

The service enforces a rate limit; when exceeded it returns a 429 response with a `Retry-After` header indicating how long to wait. If the eventstream cannot be found, the call returns an ItemNotFound error. No plan restrictions or preview/beta flags are stated for this operation.
