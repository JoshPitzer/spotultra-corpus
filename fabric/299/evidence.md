---
plane: Fabric
spotultra_id: "299"
operation_id: Topology_PauseEventstreamSource
capability: eventstream/sources/pause
method: POST
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/sources/{sourceId}/pause
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 299 — Topology_PauseEventstreamSource

## Spec source

`tools/sources/authoring/eventstream/actions/sources.json` — the operation located by `"x-spotultra-spotultra-id": "299"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/eventstream/actions/sources.json` (spec record)

"Pause running the specified source in the eventstream." (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/sources/{sourceId}/pause"]["post"].summary`)
"Permissions: The caller must have *read and write* permissions for the eventstream." (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/sources/{sourceId}/pause"]["post"].description`)
"Required Delegated Scopes: Eventstream.ReadWrite.All or Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/sources/{sourceId}/pause"]["post"].description`)
URI parameters: `eventstreamId`; `sourceId` — "The eventstream source ID." (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/sources/{sourceId}/pause"]["post"].parameters[2].description`); `workspaceId` (all path, required, uuid).
200 OK: "Pause request completed successfully." (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/sources/{sourceId}/pause"]["post"].responses["200"].description`) (no response body).
429 Too Many Requests returns an `ErrorResponse` with a `Retry-After` header; other status codes return common error codes including "ItemNotFound - The requested item was not found." (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/sources/{sourceId}/pause"]["post"].responses.default.description`)
"A Business Events source response. Source-data preview and source-level pause/resume are not supported." (`definitions["source.BusinessEventsSourceResponse"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/eventstream/topology/pause-eventstream-source

Supported Microsoft Entra identities: user, service principal and managed identity.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/sources/{sourceId}/pause`
No request body is defined for this operation.
