---
plane: PowerBI
spotultra_id: "126"
operation_id: Gateways_GetDatasource
capability: gateways/gateway-datasources/get
method: GET
path: /v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 126 — Gateways_GetDatasource

## Spec source

`tools/sources/authoring/gateways/actions/gateway-datasources.json` — the operation located by `"x-spotultra-spotultra-id": "126"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/gateways/actions/gateway-datasources.json` (spec record)

Returns the specified data source from the specified gateway. (`paths["/v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}"]["get"].summary`)
Permissions: the user must have gateway admin permissions. (`paths["/v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}"]["get"].description`)
Required Scope: Dataset.ReadWrite.All or Dataset.Read.All. (`paths["/v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}"]["get"].description`)
Limitations: Virtual network (VNet) gateways aren't supported. (`paths["/v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/gateways/get-datasource

Request: `GET https://api.powerbi.com/v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}`.
URI parameters: `gatewayId` (the gateway ID; for a gateway cluster this is the primary gateway's ID) and `datasourceId` (the data source ID), both required path parameters.
Response: 200 OK returning a single `GatewayDatasource` object with `id`, `gatewayId`, `datasourceName`, `datasourceType`, `connectionDetails`, `credentialType`, and `credentialDetails`.
