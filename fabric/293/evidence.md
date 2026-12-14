---
plane: Fabric
spotultra_id: "293"
operation_id: Topology_ResumeEventstreamDestination
capability: eventstream/destinations/resume
method: POST
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/destinations/{destinationId}/resume
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 293 — Topology_ResumeEventstreamDestination

## Spec source

`tools/sources/authoring/eventstream/actions/destinations.json` — the operation located by `"x-spotultra-spotultra-id": "293"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/eventstream/actions/destinations.json` (spec record)

"Resume running the specified destination in the eventstream." (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/destinations/{destinationId}/resume"]["post"].summary`)
"Permissions: The caller must have *read and write* permissions for the eventstream." (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/destinations/{destinationId}/resume"]["post"].description`)
"Required Delegated Scopes: Eventstream.ReadWrite.All or Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/destinations/{destinationId}/resume"]["post"].description`)
URI parameters: `destinationId` — "The eventstream destination ID." (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/destinations/{destinationId}/resume"]["post"].parameters[2].description`); `eventstreamId`; `workspaceId` (all path, required, uuid).
200 OK: "Resume request completed successfully." (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/destinations/{destinationId}/resume"]["post"].responses["200"].description`) (no response body).
429 Too Many Requests returns an `ErrorResponse` with a `Retry-After` header; other status codes return common error codes including "ItemNotFound - The requested item was not found." (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/destinations/{destinationId}/resume"]["post"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/eventstream/topology/resume-eventstream-destination

Supported Microsoft Entra identities: user, service principal and managed identity.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/destinations/{destinationId}/resume`
Request body is a `DataSourceStartRequest`: `startType` (required, `DataSourceStartType` enum: Now, WhenLastStopped, CustomTime) and `customStartDateTime` (optional, date-time in UTC, format YYYY-MM-DDTHH:mm:ssZ).
Sample request body: a JSON object carrying both members of the contract body, the required string `startType` and the optional date-time string `customStartDateTime`.

## Maintained eligibility and requirements

The maintained destination identity rule excludes topology records of public type CustomEndpoint; readiness checks remain separate.
