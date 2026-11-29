---
plane: PowerBI
spotultra_id: "125"
operation_id: Gateways_DeleteDatasource
capability: gateways/gateway-datasources/delete
method: DELETE
path: /v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 125 — Gateways_DeleteDatasource

## Operation

DELETE `/v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation permanently removes one specific data source from a specified on-premises data gateway. The caller identifies exactly which data source to remove by supplying both the gateway ID and the data source's own ID.

## What it returns or changes

It deletes the identified data source from the gateway; there is no response body on success. Any dataset that depended on this data source for gateway connectivity will no longer be able to use it for refresh until it's reconfigured or the data source is re-created.

## Who can call it and at what scope

The caller must have gateway admin permissions on the gateway, and the request must carry the Dataset.ReadWrite.All delegated scope. The effect is scoped to the single named data source on the specified gateway, not tenant-wide: it removes only the one data source identified, leaving the gateway's other data sources untouched.

## Limitations

Virtual network (VNet) gateways aren't supported.
