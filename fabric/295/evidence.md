---
plane: Fabric
spotultra_id: "295"
operation_id: Topology_PauseEventstream
capability: eventstream/topology/pause
method: POST
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/pause
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 295 — Topology_PauseEventstream

## Spec source

`tools/sources/authoring/eventstream/actions/topology.json` — the operation located by `"x-spotultra-spotultra-id": "295"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/eventstream/actions/topology.json` (spec record)

"Pause running all supported sources and destinations of the eventstream." (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/pause"]["post"].summary`)
Permissions: "The caller must have *read and write* permissions for the eventstream." (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/pause"]["post"].description`)
Required Delegated Scopes: Eventstream.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/pause"]["post"].description`)
Responses: `200 OK` — "Pause request completed successfully." (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/pause"]["post"].responses["200"].description`) (no response body); `429 Too Many Requests` returns an `ErrorResponse` with a `Retry-After` header; other status codes return `ErrorResponse` with common error code ItemNotFound ("The requested item was not found." (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/pause"]["post"].responses.default.description`)).

### https://learn.microsoft.com/en-us/rest/api/fabric/eventstream/topology/pause-eventstream

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/pause`, with no request body.
URI parameters: `workspaceId` (path, required, uuid) — the workspace ID; `eventstreamId` (path, required, uuid) — the eventstream ID.
Sample request shows a bare POST to the pause endpoint for one workspace and eventstream, with a 200 status code and no response body in the sample.
