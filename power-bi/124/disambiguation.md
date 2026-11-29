---
plane: PowerBI
spotultra_id: "124"
operation_id: Gateways_CreateDatasource
capability: gateways/gateway-datasources/create
method: POST
path: /v1.0/myorg/gateways/{gatewayId}/datasources
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 124 — Gateways_CreateDatasource

## Commonly confused with

### PowerBI 123 — Gateways_GetDatasources

This operation creates a new data source on a gateway; the sibling only lists the data sources that already exist there.

Choose PowerBI 123 when: you want to see the data sources already registered on a gateway.
Choose this operation when: you need to add a brand-new data source to a gateway.

### PowerBI 125 — Gateways_DeleteDatasource

This operation adds a new data source to a gateway; the sibling permanently removes an existing data source from a gateway by its ID.

Choose PowerBI 125 when: you need to remove a data source that's already on a gateway.
Choose this operation when: you need to add a data source that doesn't exist on the gateway yet.

### PowerBI 126 — Gateways_GetDatasource

This operation creates a new data source; the sibling retrieves details of one specific, already-existing data source by its ID.

Choose PowerBI 126 when: you need details about a data source that already exists.
Choose this operation when: you need to bring a new data source into existence on the gateway.

### PowerBI 127 — Gateways_UpdateDatasource

This operation creates a brand-new data source; the sibling changes the credentials of a data source that already exists.

Choose PowerBI 127 when: you need to change the credentials on an existing data source.
Choose this operation when: the data source doesn't exist on the gateway yet and needs to be created first.

### PowerBI 128 — Gateways_GetDatasourceStatus

This operation creates a new data source; the sibling checks the live connectivity status of a data source that has already been created.

Choose PowerBI 128 when: you want to verify an existing data source can currently connect.
Choose this operation when: the data source hasn't been registered on the gateway yet.
