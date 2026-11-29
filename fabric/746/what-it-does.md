---
plane: Fabric
spotultra_id: "746"
operation_id: Connections_GetConnection
capability: connections/admin-connections/get
method: GET
path: /v1/admin/connections/{connectionId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 746 — Connections_GetConnection

## Operation

GET `/v1/admin/connections/{connectionId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Returns one connection by its ID for a Fabric administrator, whether or not the caller holds any role on that connection.

## What it returns or changes

A read-only call. The response is the connection object: `id`, `displayName`, `gatewayId`, `connectivityType` (ShareableCloud, PersonalCloud, OnPremisesGateway, OnPremisesGatewayPersonal, VirtualNetworkGateway or StreamingVirtualNetworkGateway), `connectionDetails` (`type` and `path`), `privacyLevel`, `credentialDetails` (credential type, single sign-on type, connection encryption and the skip-test flag, not the secrets), `connectionRecency` (created, last bound and last credential-used timestamps), `myRole` (the caller's own effective role, omitted when it has none), and for cloud connections the usage flags `allowConnectionUsageInGateway` and `allowUsageInUserControlledCode`. Credential secrets are not returned.

## Who can call it and at what scope

The scope is tenant-wide administration: the caller must be a Fabric administrator or authenticate with a service principal, and needs no role on the connection itself. The required delegated scopes are Tenant.Read.All or Tenant.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

Fabric tenant admin connection management is in Preview. The spec states no other limitations. A 429 response carries a `Retry-After` header. The listed error code is `EntityNotFound` when the connection does not exist.
