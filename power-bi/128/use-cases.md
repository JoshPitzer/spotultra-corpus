---
plane: PowerBI
spotultra_id: "128"
operation_id: Gateways_GetDatasourceStatus
capability: gateways/gateway-datasources/status
method: GET
path: /v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}/status
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 128 — Gateways_GetDatasourceStatus

## 1. Diagnosing a failed scheduled refresh

A dataset's scheduled refresh failed overnight and the on-call gateway admin needs to rule out a broken data source connection before looking elsewhere. Checking the data source's connectivity status shows whether the gateway can currently reach it, narrowing down where the failure lies.

## 2. Confirming a credential rotation worked

After updating the credentials on a gateway data source, an administrator wants confirmation that the new credentials actually work before telling the report owners the issue is resolved. Checking the status immediately after the update confirms whether the connection now succeeds.

## 3. Pre-flight check before relying on a data source

Before pointing a new dataset at an existing gateway data source for scheduled refresh, someone wants to confirm the data source is currently reachable rather than discovering a connectivity problem after the dataset is already in use. Checking its status first gives that confirmation.
