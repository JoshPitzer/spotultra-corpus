---
plane: PowerBI
spotultra_id: "128"
operation_id: Gateways_GetDatasourceStatus
capability: gateways/gateway-datasources/status
method: GET
path: /v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}/status
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 128 — Gateways_GetDatasourceStatus

## Operation

GET `/v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}/status` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation checks the live connectivity status of one data source registered on a gateway. Given a gateway ID and a data source ID as path parameters, it asks the gateway to attempt to connect to that data source using its currently stored credentials, and reports the outcome. It does not read or modify the data source's configuration or credentials — it only reports whether a connection attempt using them succeeds at the moment the call is made.

## What it returns or changes

A successful connectivity check returns 200 OK. If the gateway cannot reach the data source, the response reflects that failure — the documented example shows a 400 response carrying an error such as `DM_GWPipeline_Client_GatewayUnreachable` — rather than a static description of the data source. Nothing about the data source's stored configuration or credentials is changed by this call.

## Who can call it and at what scope

The check is scoped to the single data source named in the path, not tenant-wide. The caller must have gateway admin permissions on the gateway that hosts the data source. The required delegated scope is Dataset.ReadWrite.All.

## Limitations

Virtual network (VNet) gateways aren't supported.
