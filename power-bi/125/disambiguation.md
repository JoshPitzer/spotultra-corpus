---
plane: PowerBI
spotultra_id: "125"
operation_id: Gateways_DeleteDatasource
capability: gateways/gateway-datasources/delete
method: DELETE
path: /v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 125 — Gateways_DeleteDatasource

## Commonly confused with

### PowerBI 123 — Gateways_GetDatasources

This operation permanently removes one data source from a gateway; the sibling only lists all the data sources that exist there, changing nothing.

Choose PowerBI 123 when: you want to see what data sources exist on a gateway before deciding what to do.
Choose this operation when: you already know which data source to remove and want it deleted.

### PowerBI 124 — Gateways_CreateDatasource

This operation deletes an existing data source; the sibling creates a brand-new one on the gateway.

Choose PowerBI 124 when: you need to add a new data source to a gateway.
Choose this operation when: you need to remove a data source that already exists.

### PowerBI 126 — Gateways_GetDatasource

This operation deletes a data source by ID; the sibling retrieves the details of a data source by ID without removing it.

Choose PowerBI 126 when: you want to inspect a data source's details without changing anything.
Choose this operation when: you want that data source permanently removed.

### PowerBI 127 — Gateways_UpdateDatasource

This operation removes a data source entirely; the sibling only changes the credentials of an existing data source, leaving it in place.

Choose PowerBI 127 when: the data source should stay registered but with different credentials.
Choose this operation when: the data source should no longer exist on the gateway at all.

### PowerBI 128 — Gateways_GetDatasourceStatus

This operation removes a data source; the sibling only checks whether an existing data source can currently connect, without deleting it.

Choose PowerBI 128 when: you want to know if a data source is reachable, not remove it.
Choose this operation when: you want the data source gone from the gateway.
