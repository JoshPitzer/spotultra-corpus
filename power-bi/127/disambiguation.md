---
plane: PowerBI
spotultra_id: "127"
operation_id: Gateways_UpdateDatasource
capability: gateways/gateway-datasources/update
method: PATCH
path: /v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 127 — Gateways_UpdateDatasource

## Commonly confused with

### PowerBI 123 — Gateways_GetDatasources

Sibling 123 only reads: it returns every data source registered on a gateway, and changes nothing.

Choose PowerBI 123 when: the goal is to see all data sources currently registered on a gateway.
Choose this operation when: the goal is to change the stored credentials of one already-known data source.

### PowerBI 124 — Gateways_CreateDatasource

Sibling 124 adds a brand-new data source registration to a gateway rather than modifying one that already exists.

Choose PowerBI 124 when: the goal is to register a data source on a gateway for the first time.
Choose this operation when: the data source already exists on the gateway and only its credentials or connection settings need to change.

### PowerBI 125 — Gateways_DeleteDatasource

Sibling 125 permanently removes a data source's registration from a gateway instead of changing its credentials.

Choose PowerBI 125 when: the goal is to remove a data source's registration from a gateway entirely.
Choose this operation when: the data source should remain registered but its credentials need to be replaced.

### PowerBI 126 — Gateways_GetDatasource

Sibling 126 only reads: it returns the details of one data source without changing its credentials.

Choose PowerBI 126 when: the goal is to look up the details of a single data source by ID.
Choose this operation when: the goal is to change that data source's stored credentials.

### PowerBI 128 — Gateways_GetDatasourceStatus

Sibling 128 checks whether the gateway can currently connect to a data source; it doesn't change any stored credentials.

Choose PowerBI 128 when: the goal is to check whether a data source is currently reachable using its stored credentials.
Choose this operation when: the goal is to replace or change those stored credentials, for example because the connection is failing due to outdated credentials.
