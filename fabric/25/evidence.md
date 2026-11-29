---
plane: Fabric
spotultra_id: "25"
operation_id: Connections_UpdateConnectionRoleAssignment
capability: user-access/connection-role-assignments/update
method: PATCH
path: /v1/connections/{connectionId}/roleAssignments/{connectionRoleAssignmentId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 25 — Connections_UpdateConnectionRoleAssignment

## Spec source

`tools/sources/authoring/user-access/actions/connection-role-assignments.json` — the operation located by `"x-spotultra-spotultra-id": "25"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/user-access/actions/connection-role-assignments.json` (spec record)

Permissions: The caller must be an *Owner* of the connection or be an *Admin* on the gateway that's bound to the connection. (`paths["/v1/connections/{connectionId}/roleAssignments/{connectionRoleAssignmentId}"]["patch"].description`)
Required Delegated Scopes: Connection.ReadWrite.All. (`paths["/v1/connections/{connectionId}/roleAssignments/{connectionRoleAssignmentId}"]["patch"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/connections/update-connection-role-assignment

Updates the principal's role assignment for the connection. To get the principal user ID required for request body, see Find the user ID.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `PATCH https://api.fabric.microsoft.com/v1/connections/{connectionId}/roleAssignments/{connectionRoleAssignmentId}`.
URI parameters: `connectionId` (path, required, uuid) — the ID of the connection; `connectionRoleAssignmentId` (path, required, uuid) — the ID of the role assignment.
Request body (`UpdateConnectionRoleAssignmentRequest`): `role` (required, `ConnectionRole`) — the connection role of the principal.
`ConnectionRole` enum: `User`, `UserWithReshare`, `Owner`.
Responses: 200 OK returns the updated `ConnectionRoleAssignment` (`id`, `principal`, `role`).
Sample request sends only the required `role` to change an assignment's role; the 200 sample response echoes the assignment with its new `role`, unchanged `principal` and `id`.
Error codes: 429 Too Many Requests (`Retry-After` header states the wait in seconds); Other status codes — UnknownError.
