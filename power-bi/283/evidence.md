---
plane: PowerBI
spotultra_id: "283"
operation_id: Reports_GetDatasources
capability: reports/report-datasources/get-datasources
method: GET
path: /v1.0/myorg/reports/{reportId}/datasources
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 283 — Reports_GetDatasources

## Spec source

`tools/sources/authoring/reports/actions/report-datasources.json` — the operation located by `"x-spotultra-spotultra-id": "283"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/reports/actions/report-datasources.json` (spec record)

"Returns a list of data sources for the specified paginated report (RDL) from **My workspace**." (`paths["/v1.0/myorg/reports/{reportId}/datasources"]["get"].summary`)
Required Scope: "Report.ReadWrite.All or Report.Read.All" (`paths["/v1.0/myorg/reports/{reportId}/datasources"]["get"].description`)
`reportId` (path, required, string uuid): "The report ID." (`paths["/v1.0/myorg/reports/{reportId}/datasources"]["get"].parameters[0].description`)
`Datasource` fields: `name` (deprecated, DirectQuery only), `connectionString` (deprecated, DirectQuery only), `datasourceType`, `connectionDetails`, `gatewayId` ("empty when not bound to a gateway" (`definitions["Datasource"].properties.gatewayId.description`)), `datasourceId` ("empty when not bound to a gateway" (`definitions["Datasource"].properties.gatewayId.description`)).

### https://learn.microsoft.com/en-us/rest/api/power-bi/reports/get-datasources

Interface: `GET https://api.powerbi.com/v1.0/myorg/reports/{reportId}/datasources`.
Responses: 200 OK returns a `Datasources` object.
`DatasourceConnectionDetails` fields: `server`, `database`, `url`, `path`, `kind`, `account`, `domain`, `emailAddress`, `loginServer`, `classInfo`.
The sample `GET /v1.0/myorg/reports/{reportId}/datasources` returns a 200 response with a `value` array of data source objects showing `name` and `datasourceType` strings, `datasourceId` and `gatewayId` (uuid strings), and `connectionDetails` with `server` and `database` strings; the contract marks all of them optional.
