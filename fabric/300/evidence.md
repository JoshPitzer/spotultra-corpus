---
plane: Fabric
spotultra_id: "300"
operation_id: Topology_ResumeEventstreamSource
capability: eventstream/sources/resume
method: POST
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/sources/{sourceId}/resume
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 300 — Topology_ResumeEventstreamSource

## Spec source

`tools/sources/authoring/eventstream/actions/sources.json` — the operation located by `"x-spotultra-spotultra-id": "300"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/eventstream/actions/sources.json` (spec record)

"Resume running the specified source in the eventstream." (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/sources/{sourceId}/resume"]["post"].summary`)
"Permissions: The caller must have *read and write* permissions for the eventstream." (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/sources/{sourceId}/resume"]["post"].description`)
"Required Delegated Scopes: Eventstream.ReadWrite.All or Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/sources/{sourceId}/resume"]["post"].description`)
URI parameters: `eventstreamId`; `sourceId` — "The eventstream source ID." (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/sources/{sourceId}/resume"]["post"].parameters[2].description`); `workspaceId` (all path, required, uuid).
200 OK: "Resume request completed successfully." (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/sources/{sourceId}/resume"]["post"].responses["200"].description`) (no response body).
429 Too Many Requests returns an `ErrorResponse` with a `Retry-After` header; other status codes return common error codes including "ItemNotFound - The requested item was not found." (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/sources/{sourceId}/resume"]["post"].responses.default.description`)
"A Business Events source response. Source-data preview and source-level pause/resume are not supported." (`definitions["source.BusinessEventsSourceResponse"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/eventstream/topology/resume-eventstream-source

Microsoft Entra identities: user, service principal and managed identity callers are all supported.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/sources/{sourceId}/resume`
Request body is a `DataSourceStartRequest`: `startType` (required, `DataSourceStartType` enum: Now, WhenLastStopped, CustomTime) and `customStartDateTime` (optional, date-time in UTC, format YYYY-MM-DDTHH:mm:ssZ).
Sample request body: a JSON object holding only the required string `startType`; the optional date-time string `customStartDateTime` is omitted.
