---
plane: PowerBI
spotultra_id: "128"
operation_id: Gateways_GetDatasourceStatus
capability: gateways/gateway-datasources/status
method: GET
path: /v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}/status
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 128 — Gateways_GetDatasourceStatus

## Spec source

`tools/sources/authoring/gateways/actions/gateway-datasources.json` — the operation located by `"x-spotultra-spotultra-id": "128"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/gateways/actions/gateway-datasources.json` (spec record)

Checks the connectivity status of the specified data source from the specified gateway. (`paths["/v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}/status"]["get"].summary`)
Permissions: the user must have gateway admin permissions. (`paths["/v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}/status"]["get"].description`)
Required Scope: Dataset.ReadWrite.All. (`paths["/v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}/status"]["get"].description`)
Limitations: virtual network (VNet) gateways aren't supported. (`paths["/v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}/status"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/gateways/get-datasource-status

A successful call returns 200 OK. The documented example shows a failure case: when the gateway can't be reached, the call returns a 400 response whose `error` object has the `code` `DM_GWPipeline_Client_GatewayUnreachable`, illustrating that the response reflects the live connectivity outcome rather than a static configuration record.
