---
plane: Fabric
spotultra_id: "75"
operation_id: Gateways_DeleteGatewayMember
capability: gateways/gateway-members/delete
method: DELETE
path: /v1/gateways/{gatewayId}/members/{gatewayMemberId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 75 — Gateways_DeleteGatewayMember

## Operation

DELETE `/v1/gateways/{gatewayId}/members/{gatewayMemberId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation permanently deletes one gateway member from an on-premises gateway cluster, identified by the gateway's ID and the specific member's ID. Once removed, that machine is no longer part of the gateway cluster and can no longer be used to route connections for it.

The gateway's primary member cannot be deleted while other member gateways still exist in the cluster; the primary must remain, or the remaining members removed first, before it can be deleted.

## What it returns or changes

This changes tenant state: the specified gateway member is removed from the gateway cluster it belonged to. A successful call returns a 200 OK with no response body content beyond confirmation that the request completed.

## Who can call it and at what scope

The effect is scoped to the single gateway member identified by `gatewayId` and `gatewayMemberId`, not tenant-wide: the caller must have admin permission for that specific gateway. The required delegated scope is Gateway.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

The service enforces a rate limit; a 429 response includes a `Retry-After` header indicating how long to wait before retrying. Common errors: `EntityNotFound` — the requested resource could not be found; `InsufficientPermissionsToManageGateway` — the caller lacks permission to manage the gateway; `CannotDeletePrimaryGatewayIfClusterMemberExists` — the primary gateway cannot be deleted while another member gateway still exists.
