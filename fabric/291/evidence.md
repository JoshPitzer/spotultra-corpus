---
plane: Fabric
spotultra_id: "291"
operation_id: Topology_GetEventstreamDestinationConnection
capability: eventstream/destinations/get-connection
method: GET
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/destinations/{destinationId}/connection
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 291 — Topology_GetEventstreamDestinationConnection

## Spec source

`tools/sources/authoring/eventstream/actions/destinations.json` — the operation located by `"x-spotultra-spotultra-id": "291"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/eventstream/actions/destinations.json` (spec record)

"Returns the connection information of a specified destination of the eventstream." (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/destinations/{destinationId}/connection"]["get"].summary`)
"Permissions: The caller must have *read and write* permissions for the eventstream." (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/destinations/{destinationId}/connection"]["get"].description`)
"Required Delegated Scopes: Eventstream.ReadWrite.All or Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/destinations/{destinationId}/connection"]["get"].description`)
"Limitations: Only custom endpoints destinations are supported." (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/destinations/{destinationId}/connection"]["get"].description`)
429 Too Many Requests returns an `ErrorResponse` with a `Retry-After` header; other status codes return common error codes including "ItemNotFound - The requested item was not found." (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/destinations/{destinationId}/connection"]["get"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/eventstream/topology/get-eventstream-destination-connection

Supported Microsoft Entra identities: users, service principals and managed identities can all call this API.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/destinations/{destinationId}/connection`
URI parameters: `destinationId`, `eventstreamId`, `workspaceId` (all path, required, uuid).
200 OK response is a `DestinationConnectionResponse` with fields `fullyQualifiedNamespace`, `eventHubName`, `consumerGroupName`, and `accessKeys` (containing `primaryKey`, `secondaryKey`, `primaryConnectionString`, `secondaryConnectionString`).
Sample 200 response: a JSON object with the string members `fullyQualifiedNamespace`, `eventHubName` and `consumerGroupName` and an `accessKeys` object; in the contract these are optional members of the `CustomEndpoint` branch selected by the always-present string `type`.

## Value source

The spec copy limits this operation to custom-endpoint destinations. The value-source layer took
`destinationId` from every destination of the eventstream topology (Fabric 301). On 2026-12-17
(UTC), in a development tenant, this operation was sent a Lakehouse destination from that topology
and answered 404 with the message `Connection is not available for the type 'Lakehouse'.` The
ruling `RR-EVENTSTREAM-291-DESTINATION-TYPE` requires the destination's `type` to be
`CustomEndpoint`.

## Upstream change

The spec copy was brought to `eventstream/swagger.json` paths["/workspaces/{workspaceId}/eventstreams/{eventstreamId}/destinations/{destinationId}/connection"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[consumerGroupName].always_present`
- `response.variants[200].members[fullyQualifiedNamespace].always_present`
- `response.variants[200].members[eventHubName].always_present`
- `response.variants[200].members[+type]`
- `response.variants[200].members[+bootstrapServer]`
- `response.variants[200].members[+topicName]`
- `response.variants[200].members[+securityProtocol]`
- `response.variants[200].members[+authentications]`
- `response.variants[200].discriminators`
