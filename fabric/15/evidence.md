---
plane: Fabric
spotultra_id: "15"
operation_id: Connections_ListConnections
capability: connections/connections/list
method: GET
path: /v1/connections
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 15 — Connections_ListConnections

## Spec source

`tools/sources/authoring/connections/actions/connections.json` — the operation located by `"x-spotultra-spotultra-id": "15"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/connections/actions/connections.json` (spec record)

Returns a list of on-premises, virtual network and cloud connections the user has permission for. (`paths["/v1/connections"]["get"].summary`)
Permissions: the caller must have permission for the connection. (`paths["/v1/connections"]["get"].description`)
Required Delegated Scopes: Connection.Read.All or Connection.ReadWrite.All. (`paths["/v1/connections"]["get"].description`)
"The gateway object ID through which the connection is made. For cloud connections, this is the virtual gateway ID." (`definitions["connections.Connection"].properties.gatewayId.description`)
"Allow this connection to be utilized with either on-premises data gateways or VNet data gateways." (`definitions["connections.ShareableCloudConnection"].properties.allowConnectionUsageInGateway.description`, `definitions["connections.PersonalCloudConnection"].properties.allowConnectionUsageInGateway.description`)
"Allow this connection to be used with items that allow user-controlled code such as Notebook." (`definitions["connections.ShareableCloudConnection"].properties.allowUsageInUserControlledCode.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/connections/list-connections

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/connections`, with an optional `continuationToken` query parameter for retrieving the next page of results.
Response `ListConnectionsResponse` contains `value` (an array of connections — ShareableCloudConnection, PersonalCloudConnection, OnPremisesGatewayConnection, OnPremisesGatewayPersonalConnection, VirtualNetworkGatewayConnection, or StreamingVirtualNetworkGatewayConnection), `continuationToken`, and `continuationUri`.
Each returned connection includes `id`, `displayName`, `gatewayId`, `connectivityType`, `connectionDetails` (`type`, `path`), `privacyLevel`, `credentialDetails` (`credentialType`, `singleSignOnType`, `connectionEncryption`, `skipTestConnection`), and `connectionRecency` (`createdDateTime`, `lastBoundDateTime`, `lastCredentialUsedDateTime`, `myLastBoundDateTime`, `myLastCredentialUsedDateTime`).
429 response returns a `Retry-After` header indicating how long to wait before retrying.
Common error: `UnknownError` — An error occurred.

## Response contract — the optional credential container

The service can return a connection record that is incompletely provisioned: one that carries no
`privacyLevel` and no `credentialDetails` object at all, beside records that carry both.

The contract therefore declares `value[].credentialDetails` a nullable container. A null or absent
optional container deactivates its selected descendants instead of invalidating the response; a
container that is present still validates every member it declares. `privacyLevel` is not
required, and no credential value is synthesized — the corpus declares what the service may omit, it
does not invent what the service did not send.

## Response contract — gateway and cloud usage settings

The spec copy declares `gatewayId` on the base `connections.Connection`, so the response contract declares `value[].gatewayId` for every connectivity type rather than only in the gateway branches; for a cloud connection it holds the virtual gateway's ID. The `ShareableCloud` branch adds `value[].allowConnectionUsageInGateway` and `value[].allowUsageInUserControlledCode`, and the `PersonalCloud` branch adds `value[].allowConnectionUsageInGateway`, as `connections.ShareableCloudConnection` and `connections.PersonalCloudConnection` declare. None of the three is always present.

## Upstream change

The spec copy was brought to `platform/swagger.json` paths["/connections"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+myRole]`
