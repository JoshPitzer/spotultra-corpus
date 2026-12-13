---
plane: Fabric
spotultra_id: "19"
operation_id: Connections_GetConnection
capability: connections/connections/get
method: GET
path: /v1/connections/{connectionId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 19 — Connections_GetConnection

## Operation

GET `/v1/connections/{connectionId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation retrieves the full detail of a single connection, identified by its `connectionId`. Where listing connections returns many at once, this operation is used once the specific connection's ID is already known and its complete, current configuration is needed.

## What it returns or changes

The response is the connection object itself: `id`, `displayName`, `gatewayId` (the gateway the connection goes through, which any connectivity type may report; for a cloud connection it is the virtual gateway's ID), `connectivityType` (ShareableCloud, PersonalCloud, OnPremisesGateway, OnPremisesGatewayPersonal, VirtualNetworkGateway, or StreamingVirtualNetworkGateway), `connectionDetails` (the data source `type` and `path`), `privacyLevel`, `credentialDetails` (credential type, single sign-on type, connection encryption, and whether test-connection is skipped — never the credential secrets themselves), `connectionRecency` (creation and last-used timestamps, including the calling user's own last-bound and last-credential-used times), and `myRole` (the caller's effective role on the connection, left out when the caller has none). `ShareableCloud` connections also carry `allowConnectionUsageInGateway` (whether the connection may be used through an on-premises or VNet data gateway) and `allowUsageInUserControlledCode` (whether items that run user-controlled code, such as notebooks, may use it); `PersonalCloud` connections carry `allowConnectionUsageInGateway` only. This is a read-only operation: it changes no tenant state.

## Who can call it and at what scope

The result is scoped to the single connection identified by `connectionId`; it is not a tenant-wide listing. The caller must have permission for the connection itself, or admin permission for the gateway the connection uses. The required delegated scopes are Connection.Read.All or Connection.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

None stated beyond standard rate limiting: a 429 response includes a `Retry-After` header. The call fails with EntityNotFound if the connection doesn't exist or the caller can't see it.
