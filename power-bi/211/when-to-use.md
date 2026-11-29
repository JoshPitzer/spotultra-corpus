---
plane: PowerBI
spotultra_id: "211"
operation_id: Reports_GetDatasourcesInGroup
capability: reports/report-datasources/get-datasources
method: GET
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}/datasources
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 211 — Reports_GetDatasourcesInGroup

## Use this when

- You need to see what data sources a paginated report in a specific workspace connects to.
- You want to find the gateway ID a paginated report's data source is bound to, for gateway troubleshooting.
- You're auditing which servers or databases a paginated report in a named workspace depends on.
- You need a data source's connection details (server, database, or URL) before setting up credentials or a gateway binding.
- You want to confirm whether a paginated report's data source is bound to a gateway at all.
- The report is known as a Fabric item of type `PaginatedReport` and you want the data sources or connections it depends on: use this operation with the workspace ID as `groupId` and the report ID as `reportId`, not Fabric 353 (`Items_ListItemConnections`), which Fabric refused for a paginated report with HTTP 400 `OperationNotSupportedForItem`.
