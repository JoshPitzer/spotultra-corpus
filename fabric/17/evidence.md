---
plane: Fabric
spotultra_id: "17"
operation_id: Connections_ListSupportedConnectionTypes
capability: connections/supported-connection-types/list
method: GET
path: /v1/connections/supportedConnectionTypes
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 17 — Connections_ListSupportedConnectionTypes

## Spec source

`tools/sources/authoring/connections/actions/supported-connection-types.json` — the operation located by `"x-spotultra-spotultra-id": "17"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/connections/actions/supported-connection-types.json` (spec record)

"Lists supported connection types." (`paths["/v1/connections/supportedConnectionTypes"]["get"].summary`)
Permissions: "If called with gatewayId, the caller must have permission for the gateway." (`paths["/v1/connections/supportedConnectionTypes"]["get"].description`)
Required Delegated Scopes: "Connection.Read.All or Connection.ReadWrite.All" (`paths["/v1/connections/supportedConnectionTypes"]["get"].description`)
Microsoft Entra supported identities: "User — Yes" (`paths["/v1/connections/supportedConnectionTypes"]["get"].description`); "Service principal and Managed identities — Yes" (`paths["/v1/connections/supportedConnectionTypes"]["get"].description`).
URI Parameters: `gatewayId` (query, optional, string uuid) — "The gateway to list supported connection types. If omitted, the API lists supported connection types in the cloud." (`paths["/v1/connections/supportedConnectionTypes"]["get"].parameters[0].description`); `showAllCreationMethods` (query, optional, boolean) — "Setting that controls whether to show all creation methods. True - Show all creation methods, False - Show only recommended creation methods." (`paths["/v1/connections/supportedConnectionTypes"]["get"].parameters[1].description`); `continuationToken` (query, optional, string) — "A token for retrieving the next page of results." (`paths["/v1/connections/supportedConnectionTypes"]["get"].parameters[2].description`)
`ListSupportedConnectionTypesResponse` fields: `value` (array of `ConnectionCreationMetadata`), `continuationToken` (string, "removed from the response" (`definitions["common.PaginatedResponse"].properties.continuationToken.description`) once there are no more records), `continuationUri` (string, same removal behavior).
`ConnectionCreationMetadata` fields: `type` (string), `creationMethods` (array of `ConnectionCreationMethod`), `supportedCredentialTypes` (array of `CredentialType`), `supportedConnectionEncryptionTypes` (array of `ConnectionEncryption`), `supportsSkipTestConnection` (boolean), `supportedCredentialTypesForUsageInUserControlledCode` (array of `CredentialType`, "for allowing with items that allow user-controlled code such as Notebook" (`definitions["connections.ConnectionCreationMetadata"].properties.supportedCredentialTypesForUsageInUserControlledCode.description`)).
200 response: "OK. The operation was successful." (`paths["/v1/connections/supportedConnectionTypes"]["get"].responses["200"].description`)
429 response: "The service rate limit was exceeded. The server returns a `Retry-After` header indicating, in seconds, how long the client must wait before sending additional requests." (`paths["/v1/connections/supportedConnectionTypes"]["get"].responses["429"].description`)
Default response: "UnknownError - An error occurred." (`paths["/v1/connections/supportedConnectionTypes"]["get"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/connections/list-supported-connection-types

Interface: `GET https://api.fabric.microsoft.com/v1/connections/supportedConnectionTypes`, with optional parameters `GET https://api.fabric.microsoft.com/v1/connections/supportedConnectionTypes?gatewayId={gatewayId}&showAllCreationMethods={showAllCreationMethods}&continuationToken={continuationToken}`.
Responses: a successful call answers `200` with a `ListSupportedConnectionTypesResponse` body; a throttled call gets `429` with an `ErrorResponse` body; every other status also carries an `ErrorResponse`, whose common error code is `UnknownError`.
Sample request: a `GET` on `https://api.fabric.microsoft.com/v1/connections/supportedConnectionTypes?gatewayId={gatewayId}` returns a 200 response whose `value` array lists connection types, each with its `creationMethods`, `supportedCredentialTypes` and `supportedConnectionEncryptionTypes`, plus a `continuationToken`/`continuationUri` pair for further pages.
