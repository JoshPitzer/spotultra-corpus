---
plane: Fabric
spotultra_id: "19"
operation_id: Connections_GetConnection
capability: connections/connections/get
method: GET
path: /v1/connections/{connectionId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 19 — Connections_GetConnection

## Spec source

`tools/sources/authoring/connections/actions/connections.json` — the operation located by `"x-spotultra-spotultra-id": "19"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/connections/actions/connections.json` (spec record)

Get connection by ID. (`paths["/v1/connections/{connectionId}"]["get"].summary`)
Permissions: the caller must have permission for the connection or admin permission for the gateway of the connection. (`paths["/v1/connections/{connectionId}"]["get"].description`)
Required Delegated Scopes: Connection.Read.All or Connection.ReadWrite.All. (`paths["/v1/connections/{connectionId}"]["get"].description`)
"The gateway object ID through which the connection is made. For cloud connections, this is the virtual gateway ID." (`definitions["connections.Connection"].properties.gatewayId.description`)
"Allow this connection to be utilized with either on-premises data gateways or VNet data gateways." (`definitions["connections.ShareableCloudConnection"].properties.allowConnectionUsageInGateway.description`, `definitions["connections.PersonalCloudConnection"].properties.allowConnectionUsageInGateway.description`)
"Allow this connection to be used with items that allow user-controlled code such as Notebook." (`definitions["connections.ShareableCloudConnection"].properties.allowUsageInUserControlledCode.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/connections/get-connection

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/connections/{connectionId}`, where `connectionId` is a required path parameter (string, uuid) — the ID of the connection.
Responses: 200 OK returns a Connection object (ShareableCloudConnection, PersonalCloudConnection, OnPremisesGatewayConnection, OnPremisesGatewayPersonalConnection, VirtualNetworkGatewayConnection, or StreamingVirtualNetworkGatewayConnection) with fields `id`, `displayName`, `gatewayId`, `connectivityType`, `connectionDetails` (`type`, `path`), `privacyLevel`, `credentialDetails` (`credentialType`, `singleSignOnType`, `connectionEncryption`, `skipTestConnection`), and `connectionRecency` (`createdDateTime`, `lastBoundDateTime`, `lastCredentialUsedDateTime`, `myLastBoundDateTime`, `myLastCredentialUsedDateTime`).
429 response returns a `Retry-After` header.
Common error: EntityNotFound — the requested resource could not be found.

## Response contract — the optional credential container

The service can return a connection that is incompletely provisioned: one that carries no
`privacyLevel` and no `credentialDetails` object, where a fully provisioned connection carries both.

The contract therefore declares `credentialDetails` a nullable container, the same fact fabric/15
declares at `value[].credentialDetails`. A null or absent optional container deactivates its
selected descendants; a present container still validates its declared members. `privacyLevel` is
not required and no credential value is synthesized.

## Response contract — gateway and cloud usage settings

The spec copy declares `gatewayId` on the base `connections.Connection`, so the response contract declares `gatewayId` for every connectivity type rather than only in the gateway branches; for a cloud connection it holds the virtual gateway's ID. The `ShareableCloud` branch adds `allowConnectionUsageInGateway` and `allowUsageInUserControlledCode`, and the `PersonalCloud` branch adds `allowConnectionUsageInGateway`, as `connections.ShareableCloudConnection` and `connections.PersonalCloudConnection` declare. None of the three is always present.

## Upstream change

The spec copy was brought to `platform/swagger.json` paths["/connections/{connectionId}"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+myRole]`
