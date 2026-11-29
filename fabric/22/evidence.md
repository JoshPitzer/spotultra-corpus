---
plane: Fabric
spotultra_id: "22"
operation_id: Connections_AddConnectionRoleAssignment
capability: user-access/connection-role-assignments/add
method: POST
path: /v1/connections/{connectionId}/roleAssignments
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 22 — Connections_AddConnectionRoleAssignment

## Spec source

`tools/sources/authoring/user-access/actions/connection-role-assignments.json` — the operation located by `"x-spotultra-spotultra-id": "22"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/user-access/actions/connection-role-assignments.json` (spec record)

Permissions: The caller must have *UserWithReshare* or higher role on the connection or be an *Admin* on the gateway that's bound to the connection. (`paths["/v1/connections/{connectionId}/roleAssignments"]["post"].description`)
Required Delegated Scopes: Connection.ReadWrite.All. (`paths["/v1/connections/{connectionId}/roleAssignments"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/connections/add-connection-role-assignment

Adds a connection role assignment. To get the principal user ID required for request body, see Find the user ID.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/connections/{connectionId}/roleAssignments`.
URI parameter `connectionId` (path, required, uuid): the ID of the connection.
Request body (`AddConnectionRoleAssignmentRequest`): `principal` (required — a user, group, service principal, service principal profile, or the entire tenant), `role` (required, `ConnectionRole`).
`ConnectionRole` enum: `User` (enables user access), `UserWithReshare` (enables user with resharing access), `Owner` (enables ownership access).
Responses: 201 Created returns the new `ConnectionRoleAssignment` (`id`, `principal`, `role`) and a `Location` header pointing at the new assignment's URL.
Sample request posts the required `principal` (`id`, `type`) and `role` for a connection; the 201 sample response echoes back the created assignment with its new `id`.
Error codes: 429 Too Many Requests (`Retry-After` header states the wait in seconds); Other status codes — BadRequest (missing required parameter).
