---
plane: Fabric
spotultra_id: "72"
operation_id: Gateways_UpdateGateway
capability: gateways/gateways/update
method: PATCH
path: /v1/gateways/{gatewayId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 72 — Gateways_UpdateGateway

## Spec source

`tools/sources/authoring/gateways/actions/gateways.json` — the operation located by `"x-spotultra-spotultra-id": "72"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/gateways/actions/gateways.json` (spec record)

Updates gateway by ID. (`paths["/v1/gateways/{gatewayId}"]["patch"].summary`)

Permissions: The caller must have admin permission for the gateway. (`paths["/v1/gateways/{gatewayId}"]["patch"].description`)

Required Delegated Scopes: Gateway.ReadWrite.All (`paths["/v1/gateways/{gatewayId}"]["patch"].description`)

URI Parameters: gatewayId (path, required, string uuid) — "The ID of the gateway." (`paths["/v1/gateways/{gatewayId}"]["patch"].parameters[0].description`)

displayName is present on every request-body variant, described identically each time: "The name of the gateway. Maximum length is 200 characters." (`definitions["gateways.UpdateGatewayRequest"].properties.displayName.description`)

GatewayType enum: OnPremises, OnPremisesPersonal, VirtualNetwork, StreamingVirtualNetwork — "The type of the gateway. Additional gateway types may be added over time." (`definitions["gateways.GatewayType"].description`)

Responses: 200 OK returns a Gateway object (OnPremisesGateway, OnPremisesGatewayPersonal, VirtualNetworkGateway, or StreamingVirtualNetworkGateway) reflecting the updated properties, including the gateway's id and type. 429 Too Many Requests returns ErrorResponse: "The service rate limit was exceeded. The server returns a Retry-After header indicating, in seconds, how long the client must wait before sending additional requests." (`paths["/v1/gateways/{gatewayId}"]["patch"].responses["429"].description`) Other status codes return ErrorResponse with common error codes, including "UnknownError - An error occurred." (`paths["/v1/gateways/{gatewayId}"]["patch"].responses.default.description`)

ErrorResponse.isRetriable: "When true, the request can be retried. Use the Retry-After response header to determine the delay, if available." (`definitions["common.ErrorResponse"].properties.isRetriable.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/gateways/update-gateway

Microsoft Entra supported identities: User — Yes. Service principal and Managed identities — Yes.

Interface: `PATCH https://api.fabric.microsoft.com/v1/gateways/{gatewayId}`

The request body can be one of UpdateOnPremisesGatewayRequest, UpdateStreamingVirtualNetworkGatewayRequest, or UpdateVirtualNetworkGatewayRequest, selected by the `type` discriminator field.

UpdateOnPremisesGatewayRequest additionally allows updating allowCloudConnectionRefresh (boolean), allowCustomConnectors (boolean), and loadBalancingSetting (enum Failover or DistributeEvenly).

UpdateVirtualNetworkGatewayRequest additionally allows updating capacityId (uuid), inactivityMinutesBeforeSleep (integer, one of 30, 60, 90, 120, 150, 240, 360, 480, 720, 1440), and the member-gateway-count settings maxMemberGatewayCount, minMemberGatewayCount, numberOfMemberGateways (each 1-9, with numberOfMemberGateways mutually exclusive with the min/max pair).

UpdateStreamingVirtualNetworkGatewayRequest allows updating only displayName besides the type discriminator.

Sample request/response (on-premises gateway example) confirms the update is applied in place and the response body echoes back the updated gateway: a `PATCH https://api.fabric.microsoft.com/v1/gateways/{gatewayId}` body with the required `type` (string) and the optional `displayName`, `loadBalancingSetting` (strings), `allowCloudConnectionRefresh` and `allowCustomConnectors` (booleans) returns 200 with the full gateway object, whose `id` (string, uuid) and `type` are always present, plus the optional `displayName`, `publicKey`, `version`, `numberOfMemberGateways`, `loadBalancingSetting`, `allowCloudConnectionRefresh` and `allowCustomConnectors`.

## Upstream change

The spec copy was brought to `platform/swagger.json` paths["/gateways/{gatewayId}"].patch in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `body.members[+loadBalancingSetting]`
- `body.members[+allowCloudConnectionRefresh]`
- `body.members[+allowCustomConnectors]`
- `body.members[+capacityId]`
- `body.members[+inactivityMinutesBeforeSleep]`
- `body.members[+numberOfMemberGateways]`
- `body.members[+maxMemberGatewayCount]`
- `body.members[+minMemberGatewayCount]`
- `body.discriminators`
