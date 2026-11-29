---
plane: PowerBI
spotultra_id: "203"
operation_id: Reports_BindToGatewayInGroup
capability: reports/report-lineage/bind-to-gateway
method: POST
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}/Default.BindToGateway
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 203 — Reports_BindToGatewayInGroup

## Spec source

`tools/sources/authoring/reports/actions/report-lineage.json` — the operation located by `"x-spotultra-spotultra-id": "203"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/reports/actions/report-lineage.json` (spec record)

Binds the specified data source of the paginated report from the specified workspace to the specified gateway, optionally with a given data source ID. If you don't supply a specific data source ID, the data source will be bound to the first matching data source in the gateway. (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}/Default.BindToGateway"]["post"].summary`)
Permissions: this API call can be called by a service principal profile. (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}/Default.BindToGateway"]["post"].description`)
Required Delegated Scopes: Workspace.Read.All or Workspace.ReadWrite.All. (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}/Default.BindToGateway"]["post"].description`)
Limitations: only supports the on-premises data gateway. (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}/Default.BindToGateway"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/reports/bind-to-gateway-in-group

Interface: `POST https://api.powerbi.com/v1.0/myorg/groups/{groupId}/reports/{reportId}/Default.BindToGateway`.
Request body (`RdlBindToGatewayRequest`): `gatewayObjectId` (required, the gateway ID; for a gateway cluster this is the primary gateway's ID), `bindDetails` (required, an array of `RdlBindDetail`, each with `dataSourceName` and optionally `dataSourceObjectId`, the unique identifier for the data source in the gateway).
Response: `200 OK` with no body.
