---
plane: Fabric
spotultra_id: "18"
operation_id: Connections_DeleteConnection
capability: connections/connections/delete
method: DELETE
path: /v1/connections/{connectionId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 18 — Connections_DeleteConnection

## Spec source

`tools/sources/authoring/connections/actions/connections.json` — the operation located by `"x-spotultra-spotultra-id": "18"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/connections/actions/connections.json` (spec record)

Delete connection by ID. (`paths["/v1/connections/{connectionId}"]["delete"].summary`)
Permissions: the caller must have owner permission for the connection or admin permission for the gateway of the connection. (`paths["/v1/connections/{connectionId}"]["delete"].description`)
Required Delegated Scopes: Connection.ReadWrite.All. (`paths["/v1/connections/{connectionId}"]["delete"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/connections/delete-connection

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `DELETE https://api.fabric.microsoft.com/v1/connections/{connectionId}`, where `connectionId` is a required path parameter (string, uuid) — the ID of the connection.
Responses: 200 OK — request completed successfully, with no response body.
429 response returns a `Retry-After` header.
Common errors: EntityNotFound — the requested resource could not be found; InsufficientPermissionsToManageConnection — the caller has insufficient permissions to manage this connection.
