---
plane: Fabric
spotultra_id: "20"
operation_id: Connections_UpdateConnection
capability: connections/connections/update
method: PATCH
path: /v1/connections/{connectionId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 20 — Connections_UpdateConnection

## Spec source

`tools/sources/authoring/connections/actions/connections.json` — the operation located by `"x-spotultra-spotultra-id": "20"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/connections/actions/connections.json` (spec record)

Permissions: the caller must have permission for the connection or admin permission for the gateway of the connection. (`paths["/v1/connections/{connectionId}"]["patch"].description`)
Required Delegated Scopes: Connection.ReadWrite.All. (`paths["/v1/connections/{connectionId}"]["patch"].description`)
"The gateway object ID through which the connection is made. For cloud connections, this is the virtual gateway ID." (`definitions["connections.Connection"].properties.gatewayId.description`)
"Allow this connection to be utilized with either on-premises data gateways or VNet data gateways." (`definitions["connections.ShareableCloudConnection"].properties.allowConnectionUsageInGateway.description`, `definitions["connections.PersonalCloudConnection"].properties.allowConnectionUsageInGateway.description`)
"Allow this connection to be used with items that allow user-controlled code such as Notebook." (`definitions["connections.ShareableCloudConnection"].properties.allowUsageInUserControlledCode.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/connections/update-connection

Updates connection by ID. To encrypt credentials, see Configure credentials programmatically.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `PATCH https://api.fabric.microsoft.com/v1/connections/{connectionId}`, where `connectionId` is a required path parameter (string, uuid).
Request body is one of UpdateOnPremisesGatewayConnectionRequest, UpdateOnPremisesGatewayPersonalConnectionRequest, UpdatePersonalCloudConnectionRequest, UpdateShareableCloudConnectionRequest, UpdateStreamingVirtualNetworkGatewayConnectionRequest, or UpdateVirtualNetworkGatewayConnectionRequest — each requires `connectivityType` and optionally accepts `credentialDetails`, `displayName` (maximum length 200 characters), `privacyLevel`, and (for cloud/personal-cloud types) `allowConnectionUsageInGateway`. Only fields supplied are changed.
Responses: 200 OK returns the updated Connection object.
429 response returns a `Retry-After` header.
Common errors: EntityNotFound — the requested resource could not be found; InsufficientPermissionsToManageConnection — the caller has insufficient permissions to manage this connection; DuplicateConnectionName — the connection name is already in use; IncorrectCredentials — failed to establish connection using the Credentials input; UpdateGatewayConnectionFailed — failed to update gateway connection.

## Service behaviour

The `OAuth2` credentials take the boolean `useCallerIdentity`, which the spec copy declares in `connections.OAuth2Credentials` because Microsoft's spec defines no credentials for that type; `fabric/16` records why. On 2026-11-26, in a development tenant, the service accepted an update of a shareable cloud `PowerBI` connection whose `credentialDetails.credentials` held `credentialType` `OAuth2` and `useCallerIdentity` `true`, and its answer does not show the member. Not tried: an update without the member, `false`, and another connection type.

## Response contract — gateway and cloud usage settings

The spec copy declares `gatewayId` on the base `connections.Connection`, so the response contract declares `gatewayId` for every connectivity type; for a cloud connection it holds the virtual gateway's ID. The `ShareableCloud` branch adds `allowConnectionUsageInGateway` and `allowUsageInUserControlledCode`, and the `PersonalCloud` branch adds `allowConnectionUsageInGateway`, as `connections.ShareableCloudConnection` and `connections.PersonalCloudConnection` declare. None of the three is always present.

## Upstream change

The spec copy was brought to `platform/swagger.json` paths["/connections/{connectionId}"].patch in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `body.members[+displayName]`
- `body.members[+credentialDetails.credentials.credentialType]`
- `body.members[+credentialDetails.credentials.values]`
- `body.members[+credentialDetails.singleSignOnType]`
- `body.members[+credentialDetails.connectionEncryption]`
- `body.members[+credentialDetails.skipTestConnection]`
- `body.members[+credentialDetails.credentials.encryptedCredentials]`
- `body.members[+allowConnectionUsageInGateway]`
- `body.discriminators`
- `response.variants[200].members[+myRole]`

## Shared response schema

The success response uses the same `connections.Connection` schema as Fabric 19. Fabric reads have returned null for `credentialDetails`, so this contract accepts null in the response. Request credential requirements are unchanged.
