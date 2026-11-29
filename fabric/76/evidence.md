---
plane: Fabric
spotultra_id: "76"
operation_id: Gateways_UpdateGatewayMember
capability: gateways/gateway-members/update
method: PATCH
path: /v1/gateways/{gatewayId}/members/{gatewayMemberId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 76 — Gateways_UpdateGatewayMember

## Spec source

`tools/sources/authoring/gateways/actions/gateway-members.json` — the operation located by `"x-spotultra-spotultra-id": "76"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/gateways/actions/gateway-members.json` (spec record)

Updates gateway member of an OnPremisesGateway by ID. (`paths["/v1/gateways/{gatewayId}/members/{gatewayMemberId}"]["patch"].summary`)
Permissions: the caller must have admin permission for the gateway. (`paths["/v1/gateways/{gatewayId}/members/{gatewayMemberId}"]["patch"].description`)
Required Delegated Scopes: Gateway.ReadWrite.All. (`paths["/v1/gateways/{gatewayId}/members/{gatewayMemberId}"]["patch"].description`)
Request body (`UpdateGatewayMemberRequest`): `displayName` (string, "The display name of the gateway member. Maximum length is 200 characters." (`definitions["gateways.UpdateGatewayMemberRequest"].properties.displayName.description`)), `enabled` (boolean, "Whether the gateway member is enabled. True - Enabled, False - Not enabled." (`definitions["gateways.OnPremisesGatewayMember"].properties.enabled.description`)).

### https://learn.microsoft.com/en-us/rest/api/fabric/core/gateways/update-gateway-member

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `PATCH https://api.fabric.microsoft.com/v1/gateways/{gatewayId}/members/{gatewayMemberId}`, with required path parameters `gatewayId` (uuid) and `gatewayMemberId` (uuid).
Responses: 200 OK returns the updated `OnPremisesGatewayMember`; 429 Too Many Requests returns `ErrorResponse` with a `Retry-After` header; other status codes use common error codes `EntityNotFound` — the requested resource could not be found; `InsufficientPermissionsToManageGateway` — the caller has insufficient permissions to manage this gateway.
Sample request: `PATCH https://api.fabric.microsoft.com/v1/gateways/{gatewayId}/members/{gatewayMemberId}` with a body holding the optional `displayName` (string) and `enabled` (boolean); the sample 200 response returns the updated member showing the new `enabled` value, with `id` (string, uuid), `displayName` and `version` (strings), `publicKey` (with string `exponent` and `modulus`) and `enabled` (boolean) always present.
