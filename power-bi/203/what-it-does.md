---
plane: PowerBI
spotultra_id: "203"
operation_id: Reports_BindToGatewayInGroup
capability: reports/report-lineage/bind-to-gateway
method: POST
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}/Default.BindToGateway
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 203 — Reports_BindToGatewayInGroup

## Operation

POST `/v1.0/myorg/groups/{groupId}/reports/{reportId}/Default.BindToGateway` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation binds a paginated (RDL) report's data source, for a report in a specific named group workspace, to an on-premises data gateway. The report is identified by `reportId` within the workspace identified by `groupId`. The caller supplies the gateway's ID (`gatewayObjectId`), and one or more `bindDetails` entries naming which data source in the report (`dataSourceName`) to bind, optionally with a specific `dataSourceObjectId` identifying the exact data source registered in the gateway. If no specific data source ID is supplied, the report's data source is bound to the first matching data source found in the gateway.

This changes only the routing path the report's data source uses to reach its underlying source through the gateway — it does not change the server or database the data source points to, does not change which dataset the report is associated with, and does not alter the report's content.

## What it returns or changes

This is a write operation. It changes the gateway binding of the named data source(s) on the specified paginated report. The request body is `RdlBindToGatewayRequest`: `gatewayObjectId` (required) and `bindDetails` (required, an array of `{ dataSourceName, dataSourceObjectId }`). The response is `200 OK` with no body.

## Who can call it and at what scope

The effect is scoped to a paginated report inside the specific group workspace named by `groupId`. This call can be made by a service principal profile. The required delegated scope is `Workspace.Read.All` or `Workspace.ReadWrite.All`.

## Limitations

Only supports the on-premises data gateway.
