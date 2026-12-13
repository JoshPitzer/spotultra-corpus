---
plane: Fabric
spotultra_id: "290"
operation_id: Topology_GetEventstreamDestination
capability: eventstream/destinations/get
method: GET
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/destinations/{destinationId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 290 — Topology_GetEventstreamDestination

## Spec source

`tools/sources/authoring/eventstream/actions/destinations.json` — the operation located by `"x-spotultra-spotultra-id": "290"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/eventstream/actions/destinations.json` (spec record)

"Returns the specified destination of the eventstream." (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/destinations/{destinationId}"]["get"].summary`)
"Permissions: The caller must have *read* permissions for the eventstream." (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/destinations/{destinationId}"]["get"].description`)
"Required Delegated Scopes: Eventstream.Read.All or Eventstream.ReadWrite.All or Item.Read.All or Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/destinations/{destinationId}"]["get"].description`)
URI parameters: `destinationId` (path, required, uuid) — "The destination ID." (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/destinations/{destinationId}"]["get"].parameters[2].description`); `eventstreamId` (path, required, uuid) — "The eventstream ID." (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/destinations/{destinationId}"]["get"].parameters[1].description`); `workspaceId` (path, required, uuid) — "The workspace ID." (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/destinations/{destinationId}"]["get"].parameters[0].description`)
429 Too Many Requests returns an `ErrorResponse` with a `Retry-After` header; other status codes return common error codes including "ItemNotFound - The requested item was not found." (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/destinations/{destinationId}"]["get"].responses.default.description`)
Destination types: `destination.DestinationType` lists Activator, CustomEndpoint, Eventhouse, Lakehouse, Notebook and BusinessEvents, and says "Additional destination types may be added over time." (`definitions["destination.DestinationType"].description`) Each `…DestinationResponse` has its own `properties` definition; `destination.CustomEndpointDestinationProperties` declares no members.

### https://learn.microsoft.com/en-us/rest/api/fabric/eventstream/topology/get-eventstream-destination

Microsoft Entra identities: user, service principal and managed identity callers are all supported.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/destinations/{destinationId}`
200 OK response is a `DestinationResponse` (one of `ActivatorDestinationResponse`, `BusinessEventsDestinationResponse`, `CustomEndpointDestinationResponse`, `EventhouseDestinationResponse`, `LakehouseDestinationResponse`, `NotebookDestinationResponse`) with fields including `id`, `name`, `type`, `properties`, `inputNodes`, `inputSchemas`, `status`, and `error`.
The response always carries `status` (string: Created, Creating, Deleting, External, Failed, Paused, Pausing, Resuming, Running, Unknown, Updating or Warning) and may carry an `error` object with `errorCode`, `errorMessage` and `errorDetails`. The documented sample, a running destination with no error, shows `status` reporting the destination's live runtime state.

## Upstream change

The spec copy was brought to `eventstream/swagger.json` paths["/workspaces/{workspaceId}/eventstreams/{eventstreamId}/destinations/{destinationId}"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+properties.workspaceId]`
- `response.variants[200].members[+properties.itemId]`
- `response.variants[200].members[+properties.businessEventTypeId]`
- `response.variants[200].members[+properties.inputSerialization.type]`
- `response.variants[200].discriminators`
