---
plane: Fabric
spotultra_id: "79"
operation_id: Gateways_ListGatewayRoleAssignments
capability: user-access/gateway-role-assignments/list
method: GET
path: /v1/gateways/{gatewayId}/roleAssignments
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 79 — Gateways_ListGatewayRoleAssignments

## Spec source

`tools/sources/authoring/user-access/actions/gateway-role-assignments.json` — the operation located by `"x-spotultra-spotultra-id": "79"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/user-access/actions/gateway-role-assignments.json` (spec record)

Permissions: The caller must have *ConnectionCreator* or higher role on the gateway. (`paths["/v1/gateways/{gatewayId}/roleAssignments"]["get"].description`)
Required Delegated Scopes: Gateway.Read.All or Gateway.ReadWrite.All. (`paths["/v1/gateways/{gatewayId}/roleAssignments"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/gateways/list-gateway-role-assignments

Returns a list of gateway role assignments. This API supports pagination.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/gateways/{gatewayId}/roleAssignments`, with optional query parameter `continuationToken` for retrieving the next page of results.
URI parameter `gatewayId` (path, required, uuid): the ID of the gateway.
Response type `GatewayRoleAssignments`: `value` (array of `GatewayRoleAssignment`), plus `continuationToken` and `continuationUri` for paging when more records remain.
`GatewayRoleAssignment` fields: `id` (the object ID of the gateway role assignment), `principal` (the assignee — a user, group, service principal, service principal profile, or the entire tenant), `role` (`GatewayRole`).
`GatewayRole` enum: `Admin` (administrative access for the gateway), `ConnectionCreatorWithResharing` (connection creator with resharing access), `ConnectionCreator` (connection creator access).
Error codes: 429 Too Many Requests (`Retry-After` header states the wait in seconds); Other status codes — UnknownError.
