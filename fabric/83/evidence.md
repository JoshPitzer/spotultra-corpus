---
plane: Fabric
spotultra_id: "83"
operation_id: Gateways_UpdateGatewayRoleAssignment
capability: user-access/gateway-role-assignments/update
method: PATCH
path: /v1/gateways/{gatewayId}/roleAssignments/{gatewayRoleAssignmentId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 83 — Gateways_UpdateGatewayRoleAssignment

## Spec source

`tools/sources/authoring/user-access/actions/gateway-role-assignments.json` — the operation located by `"x-spotultra-spotultra-id": "83"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/user-access/actions/gateway-role-assignments.json` (spec record)

Permissions: The caller must have *Admin* role on the gateway. (`paths["/v1/gateways/{gatewayId}/roleAssignments/{gatewayRoleAssignmentId}"]["patch"].description`)
Required Delegated Scopes: Gateway.ReadWrite.All. (`paths["/v1/gateways/{gatewayId}/roleAssignments/{gatewayRoleAssignmentId}"]["patch"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/gateways/update-gateway-role-assignment

Updates the principal's role assignment for the gateway. To get the principal user ID required for request body, see Find the user ID.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `PATCH https://api.fabric.microsoft.com/v1/gateways/{gatewayId}/roleAssignments/{gatewayRoleAssignmentId}`.
URI parameters: `gatewayId` (path, required, uuid) — the ID of the gateway; `gatewayRoleAssignmentId` (path, required, uuid) — the ID of the role assignment.
Request body (`UpdateGatewayRoleAssignmentRequest`): `role` (required, `GatewayRole`) — the gateway role of the principal.
`GatewayRole` enum: `Admin`, `ConnectionCreatorWithResharing`, `ConnectionCreator`.
Responses: 200 OK returns the updated `GatewayRoleAssignment` (`id`, `principal`, `role`).
The request body sets only the required `role` string; the 200 response echoes the assignment with its new `role` and its unchanged `id` (uuid) and `principal`.
Error codes: 429 Too Many Requests (`Retry-After` header states the wait in seconds); Other status codes — UnknownError.
