---
plane: Fabric
spotultra_id: "298"
operation_id: Topology_GetEventstreamSourceConnection
capability: eventstream/sources/get-connection
method: GET
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/sources/{sourceId}/connection
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 298 — Topology_GetEventstreamSourceConnection

## Spec source

`tools/sources/authoring/eventstream/actions/sources.json` — the operation located by `"x-spotultra-spotultra-id": "298"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/eventstream/actions/sources.json` (spec record)

"Returns the connection information of specified source of the eventstream." (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/sources/{sourceId}/connection"]["get"].summary`)
"Permissions: The caller must have *read and write* permissions for the eventstream." (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/sources/{sourceId}/connection"]["get"].description`)
"Required Delegated Scopes: Eventstream.ReadWrite.All or Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/sources/{sourceId}/connection"]["get"].description`)
Limitations: "Only custom endpoint, Cribl, and SAP Datasphere sources are supported." (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/sources/{sourceId}/connection"]["get"].description`)
URI parameters: `eventstreamId`, `sourceId` — "The source ID." (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/sources/{sourceId}/connection"]["get"].parameters[2].description`), `workspaceId` (all path, required, uuid).
429 Too Many Requests returns an `ErrorResponse` with a `Retry-After` header; other status codes return common error codes including "ItemNotFound - The requested item was not found." (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/sources/{sourceId}/connection"]["get"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/eventstream/topology/get-eventstream-source-connection

Limitation: the reference page limits this call to custom endpoint sources; the spec copy also allows Cribl and SAP Datasphere sources.
Supported Microsoft Entra identities: users, service principals and managed identities.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/sources/{sourceId}/connection`
200 OK response is a `SourceConnectionResponse` with fields `fullyQualifiedNamespace`, `eventHubName`, and `accessKeys` (containing `primaryKey`, `secondaryKey`, `primaryConnectionString`, `secondaryConnectionString`). Note: unlike the destination-connection response, this response has no `consumerGroupName` field, since a source is fed into rather than consumed from.
Sample response: a JSON object with string values for `fullyQualifiedNamespace` and `eventHubName` and an `accessKeys` object whose contents are elided.

## Upstream change

The spec copy was brought to `eventstream/swagger.json` paths["/workspaces/{workspaceId}/eventstreams/{eventstreamId}/sources/{sourceId}/connection"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[fullyQualifiedNamespace].always_present`
- `response.variants[200].members[eventHubName].always_present`
- `response.variants[200].members[+type]`
- `response.variants[200].members[+consumerGroupName]`
- `response.variants[200].members[+bootstrapServer]`
- `response.variants[200].members[+topicName]`
- `response.variants[200].members[+securityProtocol]`
- `response.variants[200].members[+authentications]`
- `response.variants[200].discriminators`
