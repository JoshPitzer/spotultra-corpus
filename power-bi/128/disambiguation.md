---
plane: PowerBI
spotultra_id: "128"
operation_id: Gateways_GetDatasourceStatus
capability: gateways/gateway-datasources/status
method: GET
path: /v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}/status
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 128 — Gateways_GetDatasourceStatus

## Commonly confused with

### PowerBI 123 — Gateways_GetDatasources

Sibling 123 lists every data source on a gateway; it doesn't test whether any of them can currently connect.

Choose PowerBI 123 when: the goal is to see all data sources registered on a gateway.
Choose this operation when: the goal is to check whether one specific data source can currently connect.

### PowerBI 124 — Gateways_CreateDatasource

Sibling 124 registers a brand-new data source on a gateway; it doesn't test the connectivity of an existing one.

Choose PowerBI 124 when: the goal is to register a new data source on a gateway.
Choose this operation when: the goal is to check the live connectivity of a data source that's already registered.

### PowerBI 125 — Gateways_DeleteDatasource

Sibling 125 removes a data source's registration from a gateway; it doesn't report on connectivity.

Choose PowerBI 125 when: the goal is to remove a data source from a gateway.
Choose this operation when: the goal is to find out whether a data source is currently reachable.

### PowerBI 126 — Gateways_GetDatasource

Sibling 126 returns a data source's static configuration details; it doesn't attempt a live connection.

Choose PowerBI 126 when: the goal is to look up a data source's configured properties, such as its type or credential type.
Choose this operation when: the goal is to find out whether the data source can be reached right now.

### PowerBI 127 — Gateways_UpdateDatasource

Sibling 127 changes a data source's stored credentials; it doesn't report on connectivity.

Choose PowerBI 127 when: the goal is to change the credentials stored for a data source.
Choose this operation when: the goal is to check whether the currently stored credentials still let the gateway connect.
