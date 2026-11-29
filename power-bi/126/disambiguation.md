---
plane: PowerBI
spotultra_id: "126"
operation_id: Gateways_GetDatasource
capability: gateways/gateway-datasources/get
method: GET
path: /v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 126 — Gateways_GetDatasource

## Commonly confused with

### PowerBI 123 — Gateways_GetDatasources

This operation retrieves one specific data source by ID; the sibling returns the full list of every data source on a gateway.

Choose PowerBI 123 when: you don't yet know which data source you need and want to see them all.
Choose this operation when: you already have a specific data source's ID and want just that one.

### PowerBI 124 — Gateways_CreateDatasource

This operation reads an existing data source's details; the sibling creates a brand-new data source on the gateway.

Choose PowerBI 124 when: the data source doesn't exist yet and needs to be published.
Choose this operation when: the data source already exists and you want to see its details.

### PowerBI 125 — Gateways_DeleteDatasource

This operation only reads a data source's details; the sibling permanently removes that data source from the gateway.

Choose PowerBI 125 when: you want the data source removed from the gateway.
Choose this operation when: you want to view the data source's details without changing anything.

### PowerBI 127 — Gateways_UpdateDatasource

This operation retrieves a data source's current details without changing it; the sibling changes the credentials of that data source.

Choose PowerBI 127 when: you need to change the credentials on the data source.
Choose this operation when: you just need to see its current configuration.

### PowerBI 128 — Gateways_GetDatasourceStatus

This operation returns the data source's registered configuration; the sibling checks its live connectivity status instead.

Choose PowerBI 128 when: you want to know whether the data source can currently connect.
Choose this operation when: you want the data source's registered details, such as name, type, and credential type.
