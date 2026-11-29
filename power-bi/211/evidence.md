---
plane: PowerBI
spotultra_id: "211"
operation_id: Reports_GetDatasourcesInGroup
capability: reports/report-datasources/get-datasources
method: GET
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}/datasources
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 211 — Reports_GetDatasourcesInGroup

## Spec source

`tools/sources/authoring/reports/actions/report-datasources.json` — the operation located by `"x-spotultra-spotultra-id": "211"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/reports/actions/report-datasources.json` (spec record)

"Returns a list of data sources for the specified paginated report (RDL) from the specified workspace." (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}/datasources"]["get"].summary`)
Permissions: "This API call can be called by a service principal profile. For more information see: Service principal profiles in Power BI Embedded." (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}/datasources"]["get"].description`)
Required Scope: "Report.ReadWrite.All or Report.Read.All" (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}/datasources"]["get"].description`)
`groupId` (path, required, string uuid): "The workspace ID." (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}/datasources"]["get"].parameters[0].description`)
`Datasource` fields: `name` (deprecated, DirectQuery only), `connectionString` (deprecated, DirectQuery only), `datasourceType`, `connectionDetails`, `gatewayId` ("empty when not bound to a gateway" (`definitions["Datasource"].properties.gatewayId.description`)), `datasourceId` ("empty when not bound to a gateway" (`definitions["Datasource"].properties.gatewayId.description`)).

### https://learn.microsoft.com/en-us/rest/api/power-bi/reports/get-datasources-in-group

Interface: `GET https://api.powerbi.com/v1.0/myorg/groups/{groupId}/reports/{reportId}/datasources`.
`reportId` (path, required, string uuid).
Responses: 200 OK returns a `Datasources` object.
`DatasourceConnectionDetails` fields: `server`, `database`, `url`, `path`, `kind`, `account`, `domain`, `emailAddress`, `loginServer`, `classInfo`.
Sample request: `GET .../groups/{groupId}/reports/{reportId}/datasources` returns a 200 response whose `value` array holds data source objects carrying a `datasourceType` string, `datasourceId` and `gatewayId` (uuid strings) and `connectionDetails` with `server` and `database` strings, all optional in the contract.

## Service behaviour

On 2026-11-27 (UTC), in a development tenant, Fabric 353 (`Items_ListItemConnections`) was called
for a paginated report and answered 400 `OperationNotSupportedForItem`; `fabric/353/evidence.md`
records it. This operation was not called in that session, so its answer for that report was not
observed. That it is the read for a paginated report's data sources rests on the spec record
quoted above.
