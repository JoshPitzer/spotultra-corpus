---
plane: PowerBI
spotultra_id: "123"
operation_id: Gateways_GetDatasources
capability: gateways/gateway-datasources/list
method: GET
path: /v1.0/myorg/gateways/{gatewayId}/datasources
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 123 — Gateways_GetDatasources

## Spec source

`tools/sources/authoring/gateways/actions/gateway-datasources.json` — the operation located by `"x-spotultra-spotultra-id": "123"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/gateways/actions/gateway-datasources.json` (spec record)

Returns a list of data sources from the specified gateway. (`paths["/v1.0/myorg/gateways/{gatewayId}/datasources"]["get"].summary`)
Permissions: the user must have gateway admin permissions. (`paths["/v1.0/myorg/gateways/{gatewayId}/datasources"]["get"].description`)
Required Scope: Dataset.ReadWrite.All or Dataset.Read.All. (`paths["/v1.0/myorg/gateways/{gatewayId}/datasources"]["get"].description`)
Limitations: Virtual network (VNet) gateways aren't supported. (`paths["/v1.0/myorg/gateways/{gatewayId}/datasources"]["get"].description`)
The `gatewayId` path parameter is described as: "When using a gateway cluster, the gateway ID refers to the primary (first) gateway in the cluster. In such cases, gateway ID is similar to gateway cluster ID." (`paths["/v1.0/myorg/gateways/{gatewayId}/datasources"]["get"].parameters[0].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/gateways/get-datasources

Request: `GET https://api.powerbi.com/v1.0/myorg/gateways/{gatewayId}/datasources`.
Response is a `GatewayDatasources` object: an OData response wrapper whose `value` array holds `GatewayDatasource` items, each with `id`, `gatewayId`, `datasourceName`, `datasourceType`, `connectionDetails`, `credentialType`, and `credentialDetails`.
