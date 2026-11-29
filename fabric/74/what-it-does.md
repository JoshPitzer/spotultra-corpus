---
plane: Fabric
spotultra_id: "74"
operation_id: Gateways_ListGatewayMembers
capability: gateways/gateway-members/list
method: GET
path: /v1/gateways/{gatewayId}/members
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 74 — Gateways_ListGatewayMembers

## Operation

GET `/v1/gateways/{gatewayId}/members` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation lists the gateway members of an on-premises gateway cluster, identified by the gateway's ID. An on-premises gateway can be a single machine or a cluster of multiple machines (members) working together for high availability, and this call returns every member registered to the specified gateway.

For each member it returns the member's object ID, display name, installed gateway version, whether the member is currently enabled, and the member's public key (used to encrypt credentials for creating and updating connections through that member). The call takes only the gateway ID as a path parameter; it returns the current membership as recorded by the service.

## What it returns or changes

The response is a `ListGatewayMembersResponse` containing a `value` array of `OnPremisesGatewayMember` objects. Each member entry includes `id` (uuid), `displayName`, `version` (the installed gateway member's version string), `enabled` (true/false), and `publicKey` (an object with `exponent` and `modulus`). A `continuationToken` and `continuationUri` are included when more results remain.

## Who can call it and at what scope

Results are scoped to the single gateway identified by `gatewayId`, not tenant-wide: the caller must have permission for that specific gateway. The required delegated scopes are Gateway.Read.All or Gateway.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

The service enforces a rate limit; a 429 response includes a `Retry-After` header indicating how long to wait before retrying. The `EntityNotFound` error occurs if the requested gateway cannot be found.
