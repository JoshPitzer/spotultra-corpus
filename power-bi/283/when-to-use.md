---
plane: PowerBI
spotultra_id: "283"
operation_id: Reports_GetDatasources
capability: reports/report-datasources/get-datasources
method: GET
path: /v1.0/myorg/reports/{reportId}/datasources
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 283 — Reports_GetDatasources

## Use this when

- You need to see what data sources a paginated report in your own My Workspace connects to.
- You want to find the gateway ID a paginated report's data source is bound to, for gateway troubleshooting, without leaving My Workspace.
- You're checking which servers or databases a paginated report you own in My Workspace depends on.
- You need a data source's connection details (server, database, or URL) for a report sitting in My Workspace.
- You want to confirm whether a My Workspace paginated report's data source is bound to a gateway at all.
