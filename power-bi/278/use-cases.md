---
plane: PowerBI
spotultra_id: "278"
operation_id: Reports_UpdateDatasources
capability: reports/report-lineage/update-datasources
method: POST
path: /v1.0/myorg/reports/{reportId}/Default.UpdateDatasources
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 278 — Reports_UpdateDatasources

## 1. Promoting a personal paginated report from test to production

A paginated report in an analyst's My workspace currently reads from a test SQL Server and database. Once testing is complete, the owner calls this operation to repoint the named data source's `server` and `database` to the production values, which share the same schema.

## 2. Migrating after a server rename

An analyst's SQL Server has been renamed as part of an infrastructure change. The data source owner updates their personal paginated report's connection details to the new server name, keeping the same database and schema.

## 3. Updating multiple data sources on one personal paginated report at once

A personal paginated report has two named data sources — one SQL and one Azure SQL — that both need new server and database values as part of a coordinated migration. The owner submits both updates in a single `updateDetails` array.
