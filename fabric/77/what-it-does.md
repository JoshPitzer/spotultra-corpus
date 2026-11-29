---
plane: Fabric
spotultra_id: "77"
operation_id: Gateways_CheckGatewayMemberStatus
capability: gateways/gateway-members/check-status
method: POST
path: /v1/gateways/{gatewayId}/members/{gatewayMemberId}/checkStatus
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 77 — Gateways_CheckGatewayMemberStatus

## Operation

POST `/v1/gateways/{gatewayId}/members/{gatewayMemberId}/checkStatus` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation checks the live connectivity and health status of one specific gateway member, identified by the gateway's ID and the member's ID. Unlike listing a member's stored attributes, this actively probes the member to determine whether it is currently online or offline.

This API supports long running operations (LRO): a check may complete immediately with a 200 response, or it may return a 202 Accepted while the check is still in progress, with a `Location` header and `x-ms-operation-id` that can be used to poll for the result. This operation is not supported for the vnet gateway type.

## What it returns or changes

The response is a `GatewayStatusResponse` reporting the member's `status` (`Online` or `Offline`), the member's `gatewayVersion`, its `gatewayUpgradeState` (`UpToDate`, `NewVersionAvailable`, `UpgradeRequired`, or `Unknown`), and, when the member is offline or a cluster member has an error, an `errorDetails` array describing the problem.

## Who can call it and at what scope

The check is scoped to the single gateway member identified by `gatewayId` and `gatewayMemberId`, not tenant-wide: the caller must have permission for that specific gateway. The required delegated scopes are Gateway.Read.All or Gateway.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

Not supported for the vnet gateway type (`UnsupportedGatewayType`). The service enforces a rate limit; a 429 response includes a `Retry-After` header indicating how long to wait before retrying. Common errors: `EntityNotFound` — the requested resource could not be found; `InsufficientPermissionsToManageGateway` — the caller lacks permission to manage the gateway.
