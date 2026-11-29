---
plane: PowerBI
spotultra_id: "128"
operation_id: Gateways_GetDatasourceStatus
capability: gateways/gateway-datasources/status
method: GET
path: /v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}/status
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 128 — Gateways_GetDatasourceStatus

## Use this when

- A dataset refresh through a gateway keeps failing and it needs to be confirmed whether the underlying data source connection is currently working.
- Before relying on a data source for a scheduled refresh, its connectivity needs to be verified.
- After rotating or updating a data source's credentials, it needs to be confirmed that the gateway can now connect successfully.
- A gateway administrator is troubleshooting why reports built on a data source are showing stale or missing data and wants to rule out a connectivity failure.
- It needs to be determined whether a data source outage is caused by the data source being unreachable versus some other problem.
