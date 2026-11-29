---
plane: PowerBI
spotultra_id: "123"
operation_id: Gateways_GetDatasources
capability: gateways/gateway-datasources/list
method: GET
path: /v1.0/myorg/gateways/{gatewayId}/datasources
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 123 — Gateways_GetDatasources

## Use this when

- You want to see every data source currently registered on a specific on-premises gateway.
- You're auditing a gateway to confirm which data sources are published to it before making changes.
- You need the IDs of the data sources on a gateway so you can look up or manage a specific one afterward.
- You want to check the credential type or connection details configured for each data source on a gateway, all at once.
- You're preparing a report or inventory of data sources tied to a particular gateway for a gateway administrator.
- You need to confirm that a data source you just published actually shows up in the gateway's data source list.
