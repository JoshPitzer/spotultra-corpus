---
plane: Fabric
spotultra_id: "82"
operation_id: Gateways_GetGatewayRoleAssignment
capability: user-access/gateway-role-assignments/get
method: GET
path: /v1/gateways/{gatewayId}/roleAssignments/{gatewayRoleAssignmentId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 82 — Gateways_GetGatewayRoleAssignment

## Spec source

`tools/sources/authoring/user-access/actions/gateway-role-assignments.json` — the operation located by `"x-spotultra-spotultra-id": "82"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/user-access/actions/gateway-role-assignments.json` (spec record)

Permissions: The caller must have *ConnectionCreator* or higher role on the gateway. (`paths["/v1/gateways/{gatewayId}/roleAssignments/{gatewayRoleAssignmentId}"]["get"].description`)
Required Delegated Scopes: Gateway.Read.All or Gateway.ReadWrite.All. (`paths["/v1/gateways/{gatewayId}/roleAssignments/{gatewayRoleAssignmentId}"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/gateways/get-gateway-role-assignment

Returns the principal's role assignment for the gateway. To get the principal user ID required for request body, see Find the user ID.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/gateways/{gatewayId}/roleAssignments/{gatewayRoleAssignmentId}`.
URI parameters: both are required uuid path parameters — `gatewayId` identifies the gateway, and `gatewayRoleAssignmentId` identifies the role assignment on that gateway.
Responses: 200 OK returns a single `GatewayRoleAssignment` (`id`, `principal`, `role`).
The 200 response holds one assignment: `id` (uuid), a `principal` with `id` (uuid) and `type` always present plus an optional `displayName` and type-specific details, and `role` (string).
Error codes: 429 Too Many Requests (`Retry-After` header states the wait in seconds); Other status codes — UnknownError.
