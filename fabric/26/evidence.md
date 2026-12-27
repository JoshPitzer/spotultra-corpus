---
plane: Fabric
spotultra_id: "26"
operation_id: Connections_TestConnection
capability: connections/connections/test
method: POST
path: /v1/connections/{connectionId}/testConnection
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 26 — Connections_TestConnection

## Spec source

`tools/sources/authoring/connections/actions/connections.json` — the operation located by `"x-spotultra-spotultra-id": "26"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/connections/actions/connections.json` (spec record)

This API supports long running operations (LRO). (`paths["/v1/connections/{connectionId}/testConnection"]["post"].description`)
Permissions: permission to read the connection, or admin permission for the gateway that hosts the connection. (`paths["/v1/connections/{connectionId}/testConnection"]["post"].description`)
Required Delegated Scopes: Connection.Read.All or Connection.ReadWrite.All. (`paths["/v1/connections/{connectionId}/testConnection"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/connections/test-connection

Tests the connection. Provides the status of the specified connection.
Note: connections that route through a streaming virtual network gateway (`connectivityType` = `StreamingVirtualNetworkGateway`) are not supported.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/connections/{connectionId}/testConnection`, where `connectionId` is a required path parameter (string, uuid).
Responses: 200 OK returns a ConnectionStatusResponse with `status` (Online or Offline) and `errors` (an array of `errorCode`/`message` pairs describing why the connection is offline, if applicable). 202 Accepted indicates the status is still being fetched, with `Location`, `x-ms-operation-id`, and `Retry-After` headers to poll the long-running operation.
429 response returns a `Retry-After` header.
Common errors: EntityNotFound — the requested resource could not be found; InsufficientPermissionsToManageConnection — the caller has insufficient permissions to manage this connection; IncorrectCredentials — failed to establish connection using the Credentials input.
