---
plane: PowerBI
spotultra_id: "277"
operation_id: Reports_BindToGateway
capability: reports/report-lineage/bind-to-gateway
method: POST
path: /v1.0/myorg/reports/{reportId}/Default.BindToGateway
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 277 — Reports_BindToGateway

## 1. Connecting a personal paginated report to a newly installed gateway

An analyst installs a new on-premises data gateway and needs their personal paginated report in My workspace to route its data source through it. They call this operation with the new gateway's ID and the data source name.

## 2. Pinning a personal report's data source to a specific gateway registration

A personal paginated report's data source could match more than one registered data source inside a gateway cluster. The caller supplies the exact `dataSourceObjectId` alongside `dataSourceName` to bind to that specific registration rather than letting the service pick the first match.

## 3. Restoring a gateway connection after a personal gateway migration

After moving to a new gateway installation, an analyst's My-workspace paginated report needs its data source rebound to the replacement gateway. This operation is called with the new `gatewayObjectId` and the same data source name to restore the connection.
