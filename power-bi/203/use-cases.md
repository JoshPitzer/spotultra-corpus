---
plane: PowerBI
spotultra_id: "203"
operation_id: Reports_BindToGatewayInGroup
capability: reports/report-lineage/bind-to-gateway
method: POST
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}/Default.BindToGateway
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 203 — Reports_BindToGatewayInGroup

## 1. Connecting a paginated report to a newly installed gateway

A workspace admin installs a new on-premises data gateway and needs an existing paginated report in a group workspace to route its data source through it. They call this operation with the new gateway's ID and the data source name.

## 2. Pinning a data source to a specific gateway registration

A paginated report's data source could match more than one registered data source inside a gateway cluster. The caller supplies the exact `dataSourceObjectId` alongside `dataSourceName` to bind to that specific registration rather than letting the service pick the first match.

## 3. Re-establishing a gateway connection after infrastructure changes

After a gateway migration, a group-workspace paginated report's data source needs to be rebound to the replacement gateway. This operation is called with the new `gatewayObjectId` and the same data source name to restore the connection.
