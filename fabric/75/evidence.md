---
plane: Fabric
spotultra_id: "75"
operation_id: Gateways_DeleteGatewayMember
capability: gateways/gateway-members/delete
method: DELETE
path: /v1/gateways/{gatewayId}/members/{gatewayMemberId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 75 — Gateways_DeleteGatewayMember

## Spec source

`tools/sources/authoring/gateways/actions/gateway-members.json` — the operation located by `"x-spotultra-spotultra-id": "75"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/gateways/actions/gateway-members.json` (spec record)

Delete gateway member of an OnPremisesGateway by ID. (`paths["/v1/gateways/{gatewayId}/members/{gatewayMemberId}"]["delete"].summary`)
Permissions: the caller must have admin permission for the gateway. (`paths["/v1/gateways/{gatewayId}/members/{gatewayMemberId}"]["delete"].description`)
Required Delegated Scopes: Gateway.ReadWrite.All. (`paths["/v1/gateways/{gatewayId}/members/{gatewayMemberId}"]["delete"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/gateways/delete-gateway-member

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `DELETE https://api.fabric.microsoft.com/v1/gateways/{gatewayId}/members/{gatewayMemberId}`, with required path parameters `gatewayId` (uuid) and `gatewayMemberId` (uuid).
Responses: 200 OK signals success; 429 Too Many Requests carries an `ErrorResponse` plus a `Retry-After` header; other status codes carry the common error codes `EntityNotFound`, when the resource does not exist; `InsufficientPermissionsToManageGateway`, when managing the target gateway is beyond the caller's permissions; and `CannotDeletePrimaryGatewayIfClusterMemberExists`, when the member being removed is the cluster's primary gateway and at least one other member remains in the cluster.
Sample request: a `DELETE` on one member of one gateway, answered with status code 200.
