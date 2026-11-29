---
plane: Fabric
spotultra_id: "80"
operation_id: Gateways_AddGatewayRoleAssignment
capability: user-access/gateway-role-assignments/add
method: POST
path: /v1/gateways/{gatewayId}/roleAssignments
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 80 — Gateways_AddGatewayRoleAssignment

## Spec source

`tools/sources/authoring/user-access/actions/gateway-role-assignments.json` — the operation located by `"x-spotultra-spotultra-id": "80"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/user-access/actions/gateway-role-assignments.json` (spec record)

Permissions: The caller must have *ConnectionCreatorWithResharing* or higher role on the gateway. (`paths["/v1/gateways/{gatewayId}/roleAssignments"]["post"].description`)
Required Delegated Scopes: Gateway.ReadWrite.All. (`paths["/v1/gateways/{gatewayId}/roleAssignments"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/gateways/add-gateway-role-assignment

Adds a gateway role assignment. To get the principal user ID required for request body, see Find the user ID.
Note: Service Principal Profiles are not supported for Gateway Role Assignments.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/gateways/{gatewayId}/roleAssignments`.
URI parameter `gatewayId` (path, required, uuid): the ID of the gateway.
Request body (`AddGatewayRoleAssignmentRequest`): `principal` (required — a user, group, service principal, service principal profile, or the entire tenant), `role` (required, `GatewayRole`).
`GatewayRole` enum: `Admin` (administrative access), `ConnectionCreatorWithResharing` (connection creator with resharing access), `ConnectionCreator` (connection creator access).
Responses: 201 Created returns the new `GatewayRoleAssignment` (`id`, `principal`, `role`) and a `Location` header pointing at the new assignment's URL.
The request body names a `principal` (required `id`, a uuid, and required `type`, with type-specific details) and a required `role` string; the 201 response echoes back the created assignment with its new `id` (uuid) alongside `principal` and `role`.
Error codes: 429 Too Many Requests (`Retry-After` header states the wait in seconds); Other status codes — BadRequest (missing required parameter).
