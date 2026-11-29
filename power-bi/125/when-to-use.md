---
plane: PowerBI
spotultra_id: "125"
operation_id: Gateways_DeleteDatasource
capability: gateways/gateway-datasources/delete
method: DELETE
path: /v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 125 — Gateways_DeleteDatasource

## Use this when

- You need to permanently remove a data source that's no longer needed from a gateway.
- You're cleaning up a gateway's data sources after retiring the underlying database or system.
- You published a data source with the wrong connection details and need to remove it before re-creating it correctly.
- You're decommissioning a gateway and need to clear out its registered data sources first.
- You need to remove a specific data source by ID as part of an automated gateway maintenance script.
