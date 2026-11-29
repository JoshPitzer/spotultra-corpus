---
plane: Fabric
spotultra_id: "71"
operation_id: Gateways_GetGateway
capability: gateways/gateways/get
method: GET
path: /v1/gateways/{gatewayId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 71 — Gateways_GetGateway

## Spec source

`tools/sources/authoring/gateways/actions/gateways.json` — the operation located by `"x-spotultra-spotultra-id": "71"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/gateways/actions/gateways.json` (spec record)

Get gateway by ID. (`paths["/v1/gateways/{gatewayId}"]["get"].summary`)
Permissions: The caller must have permissions for the gateway. (`paths["/v1/gateways/{gatewayId}"]["get"].description`)
Required Delegated Scopes: Gateway.Read.All or Gateway.ReadWrite.All (`paths["/v1/gateways/{gatewayId}"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/gateways/get-gateway

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/gateways/{gatewayId}`
URI Parameters: gatewayId (path, required, string uuid) — The ID of the gateway.
Responses: 200 OK returns a Gateway object, one of OnPremisesGateway, OnPremisesGatewayPersonal, VirtualNetworkGateway, or StreamingVirtualNetworkGateway, depending on the gateway's type.
429 Too Many Requests: The service rate limit was exceeded. The server returns a Retry-After header indicating, in seconds, how long the client must wait before sending additional requests.
Other Status Codes: Common error codes include EntityNotFound - The requested resource could not be found.
Sample response: one 200 Gateway object showing `id` (string, uuid) and `type` (string), which the contract marks always present, with the optional members the contract lists for an on-premises gateway: `displayName`, `publicKey` (`exponent`, `modulus`), `version`, `numberOfMemberGateways` (integer), `loadBalancingSetting`, `allowCloudConnectionRefresh` and `allowCustomConnectors` (booleans).
GatewayType enumeration values: OnPremises - The on-premises gateway; OnPremisesPersonal - The on-premises gateway (personal mode); VirtualNetwork - The virtual network gateway; StreamingVirtualNetwork - The streaming virtual network gateway.
