---
plane: Fabric
spotultra_id: "24"
operation_id: Connections_GetConnectionRoleAssignment
capability: user-access/connection-role-assignments/get
method: GET
path: /v1/connections/{connectionId}/roleAssignments/{connectionRoleAssignmentId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 24 — Connections_GetConnectionRoleAssignment

## Spec source

`tools/sources/authoring/user-access/actions/connection-role-assignments.json` — the operation located by `"x-spotultra-spotultra-id": "24"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/user-access/actions/connection-role-assignments.json` (spec record)

Permissions: The caller must have *User* or higher role on the connection or be an *Admin* on the gateway that's bound to the connection. (`paths["/v1/connections/{connectionId}/roleAssignments/{connectionRoleAssignmentId}"]["get"].description`)
Required Delegated Scopes: Connection.Read.All or Connection.ReadWrite.All. (`paths["/v1/connections/{connectionId}/roleAssignments/{connectionRoleAssignmentId}"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/connections/get-connection-role-assignment

Returns the principal's role assignment for the connection. To get the principal user ID required for request body, see Find the user ID.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/connections/{connectionId}/roleAssignments/{connectionRoleAssignmentId}`.
URI parameters: both are required uuid path parameters — `connectionId` identifies the connection, and `connectionRoleAssignmentId` identifies the role assignment on that connection.
Responses: 200 OK returns a single `ConnectionRoleAssignment` (`id`, `principal`, `role`).
Sample response returns one `ConnectionRoleAssignment` with its `id`, a `principal` carrying `id` and `type`, and the `role` that principal holds.
Error codes: 429 Too Many Requests (`Retry-After` header states the wait in seconds); Other status codes — UnknownError.
