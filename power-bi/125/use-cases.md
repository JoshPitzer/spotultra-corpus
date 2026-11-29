---
plane: PowerBI
spotultra_id: "125"
operation_id: Gateways_DeleteDatasource
capability: gateways/gateway-datasources/delete
method: DELETE
path: /v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 125 — Gateways_DeleteDatasource

## 1. Removing a retired database's data source

A team decommissions an on-premises database that reports used to refresh against. The gateway administrator deletes the corresponding data source from the gateway so it no longer shows up as an available connection and stops appearing as a stale configuration.

## 2. Correcting a misconfigured data source

An administrator published a data source with incorrect connection details and realizes it needs to be re-created rather than patched. They delete the faulty data source from the gateway so a fresh one with the correct settings can be added in its place.

## 3. Cleaning up before decommissioning a gateway

Before retiring an on-premises gateway entirely, an administrator works through its registered data sources one at a time, deleting each one to leave the gateway with no dependent connections before it's taken offline.
