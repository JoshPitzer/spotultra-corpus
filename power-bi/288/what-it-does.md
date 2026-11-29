---
plane: PowerBI
spotultra_id: "288"
operation_id: Gateways_GetGatewayClusterDatasources
capability: gateways/gateway-datasources/list-cluster-datasources
method: GET
path: /v2.0/myorg/me/gatewayClusterDatasources
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 288 — Gateways_GetGatewayClusterDatasources

## Operation

GET `/v2.0/myorg/me/gatewayClusterDatasources` — Power BI plane, `api.powerbi.com`.

## What it does

This operation returns the gateway-cluster data sources visible to the signed-in user. The literal `me` segment scopes the result to that user; there is no admin or cross-user form of this route.

Its practical value is the gateway cluster ID. Microsoft's own published integration and authoring guidance both treat each returned item's `id` as the plain Fabric connection GUID, and read `clusterId` from the matching item to bind a cloud connection's credentials. No Microsoft normative REST schema states that identity equivalence, so the match is performed by the caller against a connection ID it already holds.

## What it returns or changes

A 200 response with a root object carrying a `value` array. Each item carries `id` and `clusterId` as the minimum truthful identity, and the observed members `datasourceName` and `gatewayType`. There is no server-side filter parameter in any first-party source, so the collection is returned whole and filtered by the caller.

## Who can call it and at what scope

Delegated, as the signed-in user, with the `https://analysis.windows.net/powerbi/api` audience. Application and service-principal support, the required scopes, and tenant restrictions are unresolved: no located first-party source states them.

## Limitations

Pagination is unresolved — no first-party source names a continuation token, link, or paging parameter — so no paging contract is declared. The complete value sets of `$expand` and `gatewayType` are unresolved, and no `format: uuid` is declared on `id` or `clusterId` because no normative schema declares one. Newly created connections may take seconds to appear in this collection; that is upstream eventual consistency, not HTTP pagination and not a retry policy of this operation.
