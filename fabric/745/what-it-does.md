---
plane: Fabric
spotultra_id: "745"
operation_id: Connections_ListConnections
capability: connections/admin-connections/list
method: GET
path: /v1/admin/connections
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 745 — Connections_ListConnections

## Operation

GET `/v1/admin/connections` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Lists every connection in the Fabric tenant for an administrator, not only the connections the caller has a role on. It covers cloud, on-premises gateway and virtual network gateway connections and pages through the result with a continuation token.

## What it returns or changes

A read-only call. The response has a `value` array of connection objects, each with `id`, `displayName`, `gatewayId`, `connectivityType` (ShareableCloud, PersonalCloud, OnPremisesGateway, OnPremisesGatewayPersonal, VirtualNetworkGateway or StreamingVirtualNetworkGateway), `connectionDetails` (`type` and `path`), `privacyLevel`, `credentialDetails` (credential type, single sign-on type, connection encryption and the skip-test flag, not the secrets), `connectionRecency` (created, last bound and last credential-used timestamps), `myRole` (the caller's own effective role, omitted when it has none), and for cloud connections the usage flags `allowConnectionUsageInGateway` and `allowUsageInUserControlledCode`. When more results remain it also returns `continuationToken` and `continuationUri`; pass the token back as the `continuationToken` query parameter to get the next page.

## Who can call it and at what scope

The scope is tenant-wide administration: the caller must be a Fabric administrator or authenticate with a service principal, and needs no role on the connection itself. The required delegated scopes are Tenant.Read.All or Tenant.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

Fabric tenant admin connection management is in Preview. The endpoint allows 10 requests per minute per tenant and caller identity type (user or service principal); all service principals in a tenant share one allowance, and each continuation page counts as a request, so pace pagination across applications. A 429 response carries a `Retry-After` header. Listed error codes are `Unauthorized` and `InternalServerError`.
