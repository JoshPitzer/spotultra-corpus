---
plane: PowerBI
spotultra_id: "126"
operation_id: Gateways_GetDatasource
capability: gateways/gateway-datasources/get
method: GET
path: /v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 126 — Gateways_GetDatasource

## Use this when

- You already know a data source's ID and want its details without pulling the whole gateway's list.
- You need to confirm the current connection details or credential type configured for one specific data source.
- You're verifying that a data source was created correctly right after publishing it.
- You want to check a single data source's configuration before deciding whether to update or delete it.
- You need to look up one gateway data source's name or type as part of a script that already has its ID.
