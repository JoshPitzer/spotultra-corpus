---
plane: Fabric
spotultra_id: "15"
operation_id: Connections_ListConnections
capability: connections/connections/list
method: GET
path: /v1/connections
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 15 — Connections_ListConnections

## Operation

GET `/v1/connections` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns a list of the connections the caller has permission for: on-premises gateway connections, virtual network gateway connections, and cloud connections. A connection is the stored credential-and-endpoint object that Fabric and Power BI items (semantic models, dataflows, and similar) bind to in order to reach an external data source, so this operation is the way to enumerate what connections exist rather than inspect or change any single one.

Results support pagination through an optional `continuationToken` query parameter, so large connection inventories can be retrieved a page at a time by following the continuation token returned with each response.

## What it returns or changes

The response is a list of connection objects. Each entry includes the connection's `id`, `displayName`, `gatewayId` (the gateway the connection goes through, which any connectivity type may report; for a cloud connection it is the virtual gateway's ID), `connectivityType` (for example ShareableCloud, PersonalCloud, OnPremisesGateway, OnPremisesGatewayPersonal, VirtualNetworkGateway, or StreamingVirtualNetworkGateway), `connectionDetails` (the connection's `type` and `path`), `privacyLevel`, `credentialDetails` (credential type, single sign-on type, connection encryption, and whether test-connection is skipped — never the credential secrets themselves), `connectionRecency` (creation and last-used timestamps), and `myRole` (the caller's effective role on the connection, left out when the caller has none). `ShareableCloud` connections also carry `allowConnectionUsageInGateway` (whether the connection may be used through an on-premises or VNet data gateway) and `allowUsageInUserControlledCode` (whether items that run user-controlled code, such as notebooks, may use it); `PersonalCloud` connections carry `allowConnectionUsageInGateway` only. When more results remain, the response also includes a `continuationToken` and `continuationUri` for retrieving the next page. This is a read-only operation: it changes no tenant state.

## Who can call it and at what scope

Results are scoped to the caller: the operation only lists connections the calling identity has permission for, not every connection in the tenant. The required delegated scopes are Connection.Read.All or Connection.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

None stated beyond standard rate limiting: a 429 response includes a `Retry-After` header indicating how long to wait before retrying. The `UnknownError` common error code covers unspecified failures.
