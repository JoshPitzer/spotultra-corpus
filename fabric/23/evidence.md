---
plane: Fabric
spotultra_id: "23"
operation_id: Connections_DeleteConnectionRoleAssignment
capability: user-access/connection-role-assignments/delete
method: DELETE
path: /v1/connections/{connectionId}/roleAssignments/{connectionRoleAssignmentId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 23 — Connections_DeleteConnectionRoleAssignment

## Spec source

`tools/sources/authoring/user-access/actions/connection-role-assignments.json` — the operation located by `"x-spotultra-spotultra-id": "23"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/user-access/actions/connection-role-assignments.json` (spec record)

Permissions: The caller must be an *Owner* of the connection or be an *Admin* on the gateway that's bound to the connection. (`paths["/v1/connections/{connectionId}/roleAssignments/{connectionRoleAssignmentId}"]["delete"].description`)
Required Delegated Scopes: Connection.ReadWrite.All. (`paths["/v1/connections/{connectionId}/roleAssignments/{connectionRoleAssignmentId}"]["delete"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/connections/delete-connection-role-assignment

Delete the specified role assignment for the connection. To get the principal user ID required for request body, see Find the user ID.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `DELETE https://api.fabric.microsoft.com/v1/connections/{connectionId}/roleAssignments/{connectionRoleAssignmentId}`.
URI parameters: `connectionId` (path, required, uuid) — the ID of the connection; `connectionRoleAssignmentId` (path, required, uuid) — the ID of the role assignment.
Responses: 200 OK — request completed successfully, with no response body.
Error codes: 429 Too Many Requests (`Retry-After` header states the wait in seconds); Other status codes — UnknownError.
