---
plane: Fabric
spotultra_id: "292"
operation_id: Topology_PauseEventstreamDestination
capability: eventstream/destinations/pause
method: POST
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/destinations/{destinationId}/pause
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 292 — Topology_PauseEventstreamDestination

## Spec source

`tools/sources/authoring/eventstream/actions/destinations.json` — the operation located by `"x-spotultra-spotultra-id": "292"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/eventstream/actions/destinations.json` (spec record)

"Pause running the specified destination in the eventstream." (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/destinations/{destinationId}/pause"]["post"].summary`)
"Permissions: The caller must have *read and write* permissions for the eventstream." (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/destinations/{destinationId}/pause"]["post"].description`)
"Required Delegated Scopes: Eventstream.ReadWrite.All or Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/destinations/{destinationId}/pause"]["post"].description`)
URI parameters: `destinationId` — "The eventstream destination ID." (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/destinations/{destinationId}/pause"]["post"].parameters[2].description`); `eventstreamId`; `workspaceId` (all path, required, uuid).
200 OK: "Pause request completed successfully." (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/destinations/{destinationId}/pause"]["post"].responses["200"].description`) (no response body).
429 Too Many Requests returns an `ErrorResponse` with a `Retry-After` header; other status codes return common error codes including "ItemNotFound - The requested item was not found." (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/destinations/{destinationId}/pause"]["post"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/eventstream/topology/pause-eventstream-destination

Supported Microsoft Entra identities: users, service principals and managed identities.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/destinations/{destinationId}/pause`
No request body is defined for this operation.

## Maintained eligibility and requirements

The maintained destination identity rule excludes topology records of public type CustomEndpoint; it does not replace that value with the internal DestinationCustomApp diagnostic name.
