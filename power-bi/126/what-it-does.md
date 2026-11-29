---
plane: PowerBI
spotultra_id: "126"
operation_id: Gateways_GetDatasource
capability: gateways/gateway-datasources/get
method: GET
path: /v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 126 — Gateways_GetDatasource

## Operation

GET `/v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation retrieves the details of one specific data source registered on a specified on-premises gateway. The caller must already know both the gateway ID and the data source's own ID; the operation returns that single data source's record rather than the whole list.

## What it returns or changes

The response is a single `GatewayDatasource` object containing the data source's `id`, the `gatewayId` it belongs to, its `datasourceName`, `datasourceType` (for example Sql, AnalysisServices, or another supported connector type), `connectionDetails` in JSON format, its `credentialType` (such as Basic, Windows, Anonymous, OAuth2, Key, or SAS), and `credentialDetails` describing settings such as whether end-user Azure AD identity is used. This is a read-only operation; it does not change tenant state.

## Who can call it and at what scope

The caller must have gateway admin permissions on the gateway, and the request must carry the Dataset.ReadWrite.All or Dataset.Read.All delegated scope. Results are scoped to the single named data source; nothing is returned about other data sources on the gateway or elsewhere in the tenant.

## Limitations

Virtual network (VNet) gateways aren't supported.
