---
plane: Fabric
spotultra_id: "296"
operation_id: Topology_ResumeEventstream
capability: eventstream/topology/resume
method: POST
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/resume
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 296 — Topology_ResumeEventstream

## Spec source

`tools/sources/authoring/eventstream/actions/topology.json` — the operation located by `"x-spotultra-spotultra-id": "296"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/eventstream/actions/topology.json` (spec record)

"Resume running all supported sources and destinations of the eventstream." (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/resume"]["post"].summary`)
Permissions: "The caller must have *read and write* permissions for the eventstream." (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/resume"]["post"].description`)
Required Delegated Scopes: Eventstream.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/resume"]["post"].description`)
Request body (`DataSourceStartRequest`, required): `startType` (`DataSourceStartType`, required) — the start type of the data source; `customStartDateTime` (string, date-time, optional) — "The custom start time of the data source in UTC, using the YYYY-MM-DDTHH:mm:ssZ format." (`definitions["common.DataSourceStartRequest"].properties.customStartDateTime.description`)
`DataSourceStartType` values: `Now` — "The data source starts now." (`definitions["common.DataSourceStartType"]["x-ms-enum"].values[0].description`); `WhenLastStopped` — "The data source starts when it was last stopped." (`definitions["common.DataSourceStartType"]["x-ms-enum"].values[1].description`); `CustomTime` — "The data source starts at a custom time." (`definitions["common.DataSourceStartType"]["x-ms-enum"].values[2].description`)
Responses: `200 OK` — "Resume request completed successfully." (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/resume"]["post"].responses["200"].description`) (no response body); `429 Too Many Requests` returns an `ErrorResponse` with a `Retry-After` header; other status codes return `ErrorResponse` with common error code ItemNotFound ("The requested item was not found." (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/resume"]["post"].responses.default.description`)).

### https://learn.microsoft.com/en-us/rest/api/fabric/eventstream/topology/resume-eventstream

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/resume`.
URI parameters: `workspaceId` (path, required, uuid) — the workspace ID; `eventstreamId` (path, required, uuid) — the eventstream ID.
Sample request shows `POST /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/resume` with a JSON body holding only the required string `startType` (the optional date-time `customStartDateTime` is omitted) and a 200 status response.
