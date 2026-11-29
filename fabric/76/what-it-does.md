---
plane: Fabric
spotultra_id: "76"
operation_id: Gateways_UpdateGatewayMember
capability: gateways/gateway-members/update
method: PATCH
path: /v1/gateways/{gatewayId}/members/{gatewayMemberId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 76 — Gateways_UpdateGatewayMember

## Operation

PATCH `/v1/gateways/{gatewayId}/members/{gatewayMemberId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation updates an existing gateway member of an on-premises gateway, identified by the gateway's ID and the specific member's ID. It changes attributes already stored on the member without affecting the rest of the cluster's membership.

Two attributes can be updated: the member's display name, and whether the member is enabled. Fields left out of the request body are left unchanged.

## What it returns or changes

This changes tenant state: it updates the specified gateway member's `displayName` (maximum 200 characters) and/or `enabled` flag. On success it returns the updated `OnPremisesGatewayMember`, including `id`, `displayName`, `publicKey`, `version`, and `enabled`.

## Who can call it and at what scope

The effect is scoped to the single gateway member identified by `gatewayId` and `gatewayMemberId`, not tenant-wide: the caller must have admin permission for that specific gateway. The required delegated scope is Gateway.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

The `displayName` has a maximum length of 200 characters. The service enforces a rate limit; a 429 response includes a `Retry-After` header indicating how long to wait before retrying. Common errors: `EntityNotFound` — the requested resource could not be found; `InsufficientPermissionsToManageGateway` — the caller lacks permission to manage the gateway.
