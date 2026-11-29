---
plane: PowerBI
spotultra_id: "125"
operation_id: Gateways_DeleteDatasource
capability: gateways/gateway-datasources/delete
method: DELETE
path: /v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 125 — Gateways_DeleteDatasource

## Spec source

`tools/sources/authoring/gateways/actions/gateway-datasources.json` — the operation located by `"x-spotultra-spotultra-id": "125"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/gateways/actions/gateway-datasources.json` (spec record)

Deletes the specified data source from the specified gateway. (`paths["/v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}"]["delete"].summary`)
Permissions: the user must have gateway admin permissions. (`paths["/v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}"]["delete"].description`)
Required Scope: Dataset.ReadWrite.All. (`paths["/v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}"]["delete"].description`)
Limitations: Virtual network (VNet) gateways aren't supported. (`paths["/v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}"]["delete"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/gateways/delete-datasource

Request: `DELETE https://api.powerbi.com/v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}`.
URI parameters: `gatewayId` (the gateway ID; for a gateway cluster this is the primary gateway's ID) and `datasourceId` (the data source ID), both required path parameters.
Response: 200 OK with no response body.
