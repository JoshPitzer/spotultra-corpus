---
plane: Fabric
spotultra_id: "21"
operation_id: Connections_ListConnectionRoleAssignments
capability: user-access/connection-role-assignments/list
method: GET
path: /v1/connections/{connectionId}/roleAssignments
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 21 — Connections_ListConnectionRoleAssignments

## Spec source

`tools/sources/authoring/user-access/actions/connection-role-assignments.json` — the operation located by `"x-spotultra-spotultra-id": "21"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/user-access/actions/connection-role-assignments.json` (spec record)

Permissions: The caller must have *User* or higher role on the connection or be an *Admin* on the gateway that's bound to the connection. (`paths["/v1/connections/{connectionId}/roleAssignments"]["get"].description`)
Required Delegated Scopes: Connection.Read.All or Connection.ReadWrite.All. (`paths["/v1/connections/{connectionId}/roleAssignments"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/connections/list-connection-role-assignments

Returns a list of connection role assignments. This API supports pagination.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/connections/{connectionId}/roleAssignments`, with optional query parameter `continuationToken` for retrieving the next page of results.
URI parameter `connectionId` (path, required, uuid): the ID of the connection.
Response type `ConnectionRoleAssignments`: `value` (array of `ConnectionRoleAssignment`), plus `continuationToken` and `continuationUri` for paging when more records remain.
`ConnectionRoleAssignment` fields: `id` (the object ID of the connection role assignment), `principal` (the assignee — a user, group, service principal, service principal profile, or the entire tenant), `role` (`ConnectionRole`).
`ConnectionRole` enum: `User` (enables user access for the connection), `UserWithReshare` (enables user with resharing access), `Owner` (enables ownership access).
Sample response is a 200 `ConnectionRoleAssignments` object whose `value` array holds several `ConnectionRoleAssignment` entries on one connection, each with `id`, `principal` (`id`, `type`) and `role`, showing that principals of different types can hold different roles on the same connection.
Error codes: 429 Too Many Requests (service rate limit exceeded; `Retry-After` header indicates the wait in seconds); Other status codes — UnknownError.
