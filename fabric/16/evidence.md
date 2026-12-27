---
plane: Fabric
spotultra_id: "16"
operation_id: Connections_CreateConnection
capability: connections/connections/create
method: POST
path: /v1/connections
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 16 — Connections_CreateConnection

## Spec source

`tools/sources/authoring/connections/actions/connections.json` — the operation located by `"x-spotultra-spotultra-id": "16"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/connections/actions/connections.json` (spec record)

Required Delegated Scopes: Connection.ReadWrite.All. (`paths["/v1/connections"]["post"].description`)
"The gateway object ID through which the connection is made. For cloud connections, this is the virtual gateway ID." (`definitions["connections.Connection"].properties.gatewayId.description`)
"Allow this connection to be utilized with either on-premises data gateways or VNet data gateways." (`definitions["connections.ShareableCloudConnection"].properties.allowConnectionUsageInGateway.description`, `definitions["connections.PersonalCloudConnection"].properties.allowConnectionUsageInGateway.description`)
"Allow this connection to be used with items that allow user-controlled code such as Notebook." (`definitions["connections.ShareableCloudConnection"].properties.allowUsageInUserControlledCode.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/connections/create-connection

Creates a connection. To encrypt credentials, see Configure credentials programmatically.
Permissions: if creating a gateway connection, the caller must have permissions for the gateway. Service Principals must have permission granted by a Fabric administrator (see: Service principals can create workspaces, connections, and deployment pipelines).
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/connections`.
Request body is one of CreateCloudConnectionRequest, CreateOnPremisesConnectionRequest, CreateStreamingVirtualNetworkGatewayConnectionRequest, or CreateVirtualNetworkGatewayConnectionRequest, each requiring `connectivityType`, `displayName` (maximum length 200 characters), `connectionDetails` (creation method and parameters), and `credentialDetails`; gateway-based requests also require `gatewayId`. `privacyLevel` is optional and defaults to 'Organizational' when not passed.
Responses: 201 Created returns the created Connection object (id, gatewayId, displayName, connectivityType, connectionDetails, privacyLevel, credentialDetails, connectionRecency with createdDateTime).
429 response returns a `Retry-After` header.
Common errors: DuplicateConnectionName — the connection name is already in use; InvalidConnectionDetails — the ConnectionDetails input provided is not valid; InvalidCredentialDetails — the CredentialDetails input provided is not valid; IncorrectCredentials — failed to establish connection using the Credentials input; CreateGatewayConnectionFailed — failed to create gateway connection.

## Service behaviour

Microsoft's spec lists `OAuth2` as a credential type but defines no credentials for it, so the spec copy declares them as `connections.OAuth2Credentials`, with the boolean `useCallerIdentity` required. This was tried on 2026-11-26 in a development tenant, with a shareable cloud connection of type `PowerBI` and creation method `PowerBI.Dataflows`, `credentialType` `OAuth2` and no secret in the body. Without the member the service refuses the request with 400 `InvalidInput`, whose `moreDetails` entry is `InvalidParameter` with the message `The UseCallerIdentity field is required.` With `credentialDetails.credentials.useCallerIdentity` `true` it creates the connection and answers with it. The created connection's `credentialDetails` does not show `useCallerIdentity`. On 2026-12-27 the same was sent for a shareable cloud connection of type `Lakehouse` with creation method `Lakehouse.Contents` and no parameters: the service created it, and a dataflow wrote to a lakehouse through it. Not tried: `false`, the member at another place or in another casing, other connection types, and binding or refreshing a model through the connection.

## Cloud creation

Fabric rejected an anonymous Web connection with `PersonalCloud` as invalid input (HTTP 400). Changing only the connectivity type to `ShareableCloud` succeeded. The create request schema declares the shareable cloud branch.

## Response contract — gateway and cloud usage settings

The spec copy declares `gatewayId` on the base `connections.Connection`, so the response contract declares `gatewayId` for every connectivity type; for a cloud connection it holds the virtual gateway's ID. Both cloud branches allow the optional Boolean fields `allowConnectionUsageInGateway` and `allowUsageInUserControlledCode`. The live shareable cloud response included both fields. Personal cloud support follows the shared connection schema and the observed list response.

## Upstream change

The spec copy was brought to `platform/swagger.json` paths["/connections"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `body.members[connectionDetails.parameters].items.members[+value]`
- `body.members[+gatewayId]`
- `body.members[+credentialDetails.credentials.credentialType]`
- `body.members[+credentialDetails.credentials.values]`
- `body.members[+credentialDetails.singleSignOnType]`
- `body.members[+credentialDetails.connectionEncryption]`
- `body.members[+credentialDetails.skipTestConnection]`
- `body.members[+allowConnectionUsageInGateway]`
- `body.members[+allowUsageInUserControlledCode]`
- `body.discriminators`
- `response.variants[201].members[+myRole]`

## Shared response schema

The success response uses the same `connections.Connection` schema as Fabric 19. Fabric reads have returned null for `credentialDetails`, so this contract accepts null in the response. Request credential requirements are unchanged.
