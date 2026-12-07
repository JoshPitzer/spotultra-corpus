---
plane: PowerBI
spotultra_id: "211"
operation_id: Reports_GetDatasourcesInGroup
capability: reports/report-datasources/get-datasources
method: GET
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}/datasources
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 211 — Reports_GetDatasourcesInGroup

## Operation

GET `/v1.0/myorg/groups/{groupId}/reports/{reportId}/datasources` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns the list of data sources connected to one specific paginated report (an RDL report), identified by workspace and report ID, in a named Power BI workspace (a "group"). It applies specifically to paginated reports, not to Power BI reports built on semantic models. Given a workspace ID and a report ID, it returns the data sources that report connects to, rather than the report's pages, its permissions, or its content. A paginated report is also an item of type `PaginatedReport`: this operation, not the generic list of an item's connections, returns the data sources and connections of such an item. Microsoft documents these fields as deprecated: `value[].name`, `value[].connectionString` in the response (marked deprecated and available only for DirectQuery).

Each data source entry identifies its type and connection details, and, when the data source is bound to a gateway, the gateway's ID and the data source's own ID within that gateway.

## What it returns or changes

On success, it returns a `Datasources` object whose `value` array holds one entry per data source, each with `datasourceType`, `connectionDetails` (any of `server`, `database`, `url`, `path`, `kind`, `account`, `domain`, `emailAddress`, `loginServer`, `classInfo`, depending on the source type), `gatewayId` (empty when not bound to a gateway), and `datasourceId` (empty when not bound to a gateway). Deprecated `name` and `connectionString` fields are available only for DirectQuery sources. This is a read: nothing about the report or its data sources changes as a result of calling it. There are no optional request parameters beyond the required workspace and report IDs in the path.

## Who can call it and at what scope

Results are scoped to the single paginated report identified in the request, within the named workspace — this operation does not return data sources for any other report or workspace. It can be called by a user or, per the documentation, by a service principal profile in Power BI Embedded. It requires the `Report.ReadWrite.All` or `Report.Read.All` scope.

## Limitations

None stated in the spec record. For a paginated report addressed as a Fabric item, the workspace ID is `groupId` and the report ID is `reportId`. Fabric 353 (`Items_ListItemConnections`) is not an alternative for this item type: Fabric answered it with HTTP 400 `OperationNotSupportedForItem` for a paginated report.
