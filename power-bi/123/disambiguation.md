---
plane: PowerBI
spotultra_id: "123"
operation_id: Gateways_GetDatasources
capability: gateways/gateway-datasources/list
method: GET
path: /v1.0/myorg/gateways/{gatewayId}/datasources
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 123 — Gateways_GetDatasources

## Commonly confused with

### PowerBI 124 — Gateways_CreateDatasource

This operation lists all existing data sources on a gateway; the sibling creates a brand-new data source on the gateway.

Choose PowerBI 124 when: you need to publish a new data source to a gateway.
Choose this operation when: you need to see the data sources that already exist on a gateway.

### PowerBI 125 — Gateways_DeleteDatasource

This operation lists all existing data sources on a gateway; the sibling permanently removes one specific data source from the gateway by its ID.

Choose PowerBI 125 when: you need to delete a specific data source from a gateway.
Choose this operation when: you need to see what data sources are currently on a gateway, not remove any of them.

### PowerBI 126 — Gateways_GetDatasource

This operation returns every data source on a gateway; the sibling returns only one specific data source, identified by its data source ID.

Choose PowerBI 126 when: you already know the data source's ID and want details on just that one.
Choose this operation when: you want the complete set of data sources on a gateway, not a single one.

### PowerBI 127 — Gateways_UpdateDatasource

This operation only reads the list of data sources; the sibling changes the credentials of one specific data source by its ID.

Choose PowerBI 127 when: you need to update the credentials of a specific data source.
Choose this operation when: you only need to see what data sources exist, without changing anything.

### PowerBI 128 — Gateways_GetDatasourceStatus

This operation returns the registered data sources themselves; the sibling checks the live connectivity status of one specific data source.

Choose PowerBI 128 when: you need to know whether a specific data source is currently reachable.
Choose this operation when: you need the list of data sources on a gateway, not their live connectivity state.
