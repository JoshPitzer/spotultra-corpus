---
plane: Fabric
spotultra_id: "81"
operation_id: Gateways_DeleteGatewayRoleAssignment
capability: user-access/gateway-role-assignments/delete
method: DELETE
path: /v1/gateways/{gatewayId}/roleAssignments/{gatewayRoleAssignmentId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 81 — Gateways_DeleteGatewayRoleAssignment

## Spec source

`tools/sources/authoring/user-access/actions/gateway-role-assignments.json` — the operation located by `"x-spotultra-spotultra-id": "81"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/user-access/actions/gateway-role-assignments.json` (spec record)

Permissions: The caller must have *Admin* role on the gateway. (`paths["/v1/gateways/{gatewayId}/roleAssignments/{gatewayRoleAssignmentId}"]["delete"].description`)
Required Delegated Scopes: Gateway.ReadWrite.All. (`paths["/v1/gateways/{gatewayId}/roleAssignments/{gatewayRoleAssignmentId}"]["delete"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/gateways/delete-gateway-role-assignment

Delete the specified role assignment for the gateway. To get the principal user ID required for request body, see Find the user ID.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `DELETE https://api.fabric.microsoft.com/v1/gateways/{gatewayId}/roleAssignments/{gatewayRoleAssignmentId}`.
URI parameters: `gatewayId` (path, required, uuid) — the ID of the gateway; `gatewayRoleAssignmentId` (path, required, uuid) — the ID of the role assignment.
Responses: 200 OK — request completed successfully, with no response body.
Error codes: 429 Too Many Requests (`Retry-After` header states the wait in seconds); Other status codes — UnknownError.
