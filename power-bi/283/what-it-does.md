---
plane: PowerBI
spotultra_id: "283"
operation_id: Reports_GetDatasources
capability: reports/report-datasources/get-datasources
method: GET
path: /v1.0/myorg/reports/{reportId}/datasources
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 283 — Reports_GetDatasources

## Operation

GET `/v1.0/myorg/reports/{reportId}/datasources` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns the list of data sources connected to one specific paginated report (an RDL report), identified by its report ID, in the caller's own My Workspace. It applies specifically to paginated reports, not to Power BI reports built on semantic models. Given a report ID, it returns the data sources that report connects to, rather than the report's pages, its permissions, or its content. Microsoft documents these fields as deprecated: `value[].name`, `value[].connectionString` in the response (marked deprecated and available only for DirectQuery).

Each data source entry identifies its type and connection details, and, when the data source is bound to a gateway, the gateway's ID and the data source's own ID within that gateway.

## What it returns or changes

On success, it returns a `Datasources` object whose `value` array holds one entry per data source, each with `datasourceType`, `connectionDetails` (any of `server`, `database`, `url`, `path`, `kind`, `account`, `domain`, `emailAddress`, `loginServer`, `classInfo`, depending on the source type), `gatewayId` (empty when not bound to a gateway), and `datasourceId` (empty when not bound to a gateway). Deprecated `name` and `connectionString` fields are available only for DirectQuery sources. This is a read: nothing about the report or its data sources changes as a result of calling it. There are no optional request parameters beyond the required report ID in the path.

## Who can call it and at what scope

Results are scoped to the single paginated report identified in the request, within the caller's own My Workspace — this operation does not return data sources for a report in any named workspace or for any other report. It requires the `Report.ReadWrite.All` or `Report.Read.All` scope.

## Limitations

None stated.
