---
plane: Fabric
spotultra_id: "77"
operation_id: Gateways_CheckGatewayMemberStatus
capability: gateways/gateway-members/check-status
method: POST
path: /v1/gateways/{gatewayId}/members/{gatewayMemberId}/checkStatus
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 77 — Gateways_CheckGatewayMemberStatus

## Spec source

`tools/sources/authoring/gateways/actions/gateway-members.json` — the operation located by `"x-spotultra-spotultra-id": "77"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/gateways/actions/gateway-members.json` (spec record)

Permissions: the caller must have permission for the gateway. (`paths["/v1/gateways/{gatewayId}/members/{gatewayMemberId}/checkStatus"]["post"].description`)
Required Delegated Scopes: Gateway.Read.All or Gateway.ReadWrite.All. (`paths["/v1/gateways/{gatewayId}/members/{gatewayMemberId}/checkStatus"]["post"].description`)
`GatewayStatusResponse` fields: `status` (`GatewayStatus`), `gatewayVersion`, `gatewayUpgradeState` (`GatewayUpgradeState`), `errorDetails` (array of `ErrorResponseDetails`, "The error details when the gateway is offline or when one or many members of gateway clusters encounters an error." (`definitions["gateways.GatewayStatusResponse"].properties.errorDetails.description`)).

### https://learn.microsoft.com/en-us/rest/api/fabric/core/gateways/check-gateway-member-status

Checks the status of the specified gateway member. This API supports long running operations (LRO).
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/gateways/{gatewayId}/members/{gatewayMemberId}/checkStatus`, with required path parameters `gatewayId` (uuid) and `gatewayMemberId` (uuid).
Responses: 200 OK returns `GatewayStatusResponse`; 202 Accepted — status check is in progress, with headers `Location`, `x-ms-operation-id`, `Retry-After`; 429 Too Many Requests returns `ErrorResponse` with a `Retry-After` header; other status codes use common error codes `EntityNotFound` — the requested resource could not be found; `InsufficientPermissionsToManageGateway` — the caller has insufficient permissions to manage this gateway; `UnsupportedGatewayType` — this operation is not supported for the vnet gateway type.
`GatewayStatus` values: `Online` — the gateway is online and available for use; `Offline` — the gateway is offline, check errorDetails for more information.
`GatewayUpgradeState` values: `UpToDate`, `NewVersionAvailable`, `UpgradeRequired`, `Unknown`.
When the gateway member is offline, the 200 response carries `status` (string, always present) and may carry `gatewayVersion` and `gatewayUpgradeState` (strings) and `errorDetails`, an array of objects each with `errorCode` and `message` strings (always present) and optional `relatedResource` and `parameters`.
When the gateway member is online, the 200 response carries `status` (string, always present) with the optional `gatewayVersion` and `gatewayUpgradeState` strings; while the check is still in progress the call returns 202 instead, with `Location`, `x-ms-operation-id` and `Retry-After` headers.

## Effect — non-mutating POST

This operation checks the status of a gateway member and returns that status. It reports on
state the service already holds, and no request member it accepts changes stored state. Its POST
verb, and any long-running-operation lifecycle it uses to deliver that answer, do not make it a
write.

The captured source therefore declares `x-spotultra-effect: "read"` on this operation and the
contract carries top-level `effect: "read"`, exactly as the two inherited controls fabric/14 and
fabric/464 already do. The classification is declared per operation from that operation's own
evidence; it is never inferred from the HTTP method, and no other POST is reclassified by it.

Nothing else about this operation changes. The method, path, host, execution identity, request
members, response variants, lifecycle and pagination are all exactly as they were.

## Upstream change

The spec copy was brought to `platform/swagger.json` paths["/gateways/{gatewayId}/members/{gatewayMemberId}/checkStatus"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[errorDetails].items.members[+parameters]`
