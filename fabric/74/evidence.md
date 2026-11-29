---
plane: Fabric
spotultra_id: "74"
operation_id: Gateways_ListGatewayMembers
capability: gateways/gateway-members/list
method: GET
path: /v1/gateways/{gatewayId}/members
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 74 — Gateways_ListGatewayMembers

## Spec source

`tools/sources/authoring/gateways/actions/gateway-members.json` — the operation located by `"x-spotultra-spotultra-id": "74"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/gateways/actions/gateway-members.json` (spec record)

Lists gateway members of an OnPremisesGateway by ID. (`paths["/v1/gateways/{gatewayId}/members"]["get"].summary`)
Permissions: the caller must have permission for the gateway. (`paths["/v1/gateways/{gatewayId}/members"]["get"].description`)
Required Delegated Scopes: Gateway.Read.All or Gateway.ReadWrite.All. (`paths["/v1/gateways/{gatewayId}/members"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/gateways/list-gateway-members

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/gateways/{gatewayId}/members`, with required path parameter `gatewayId` (uuid).
Responses: 200 OK returns `ListGatewayMembersResponse`; 429 Too Many Requests returns `ErrorResponse` with a `Retry-After` header; other status codes use common error code `EntityNotFound` — the requested resource could not be found.
`ListGatewayMembersResponse` fields: `value` (array of `OnPremisesGatewayMember`), `continuationToken`, `continuationUri`.
`OnPremisesGatewayMember` fields: `id` (uuid), `displayName`, `enabled` (boolean), `version` (the installed gateway member's version), `publicKey` (`PublicKey`, used to encrypt credentials for creating and updating connections).
`PublicKey` fields: `exponent`, `modulus`.
Sample response: a 200 body whose `value` array lists gateway members, each carrying `id` (string, uuid), `displayName` and `version` (strings), `publicKey` (with string `exponent` and `modulus`) and `enabled` (boolean), all always present.
