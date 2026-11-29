---
plane: PowerBI
spotultra_id: "123"
operation_id: Gateways_GetDatasources
capability: gateways/gateway-datasources/list
method: GET
path: /v1.0/myorg/gateways/{gatewayId}/datasources
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 123 — Gateways_GetDatasources

## Operation

GET `/v1.0/myorg/gateways/{gatewayId}/datasources` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns the full list of data sources registered on a specified on-premises data gateway. Given a gateway ID, it returns every data source that has been published to that gateway, without needing to know each data source's individual ID in advance.

When the gateway is part of a gateway cluster, the gateway ID used is the ID of the primary (first) gateway in the cluster, which behaves as an alias for the cluster as a whole.

## What it returns or changes

The response is an OData-wrapped collection: a `value` array of data source objects. Each data source entry includes its unique `id`, the `gatewayId` it belongs to, a `datasourceName`, a `datasourceType` (for example Sql, AnalysisServices, OData, or one of the other supported connector types), `connectionDetails` in JSON format, the `credentialType` configured for it (such as Basic, Windows, Anonymous, OAuth2, Key, or SAS), and `credentialDetails` describing settings such as whether end-user Azure AD identity is used for single sign-on. This is a read-only operation; it does not change tenant state.

## Who can call it and at what scope

The caller must have gateway admin permissions on the gateway being queried, and the request must carry the Dataset.ReadWrite.All or Dataset.Read.All delegated scope. Results are scoped to the specified gateway: the response contains only the data sources registered to that one gateway, not a tenant-wide inventory of every data source across every gateway.

## Limitations

Virtual network (VNet) gateways aren't supported by this operation.
