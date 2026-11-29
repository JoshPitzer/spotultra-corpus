---
plane: PowerBI
spotultra_id: "205"
operation_id: Reports_UpdateDatasourcesInGroup
capability: reports/report-lineage/update-datasources
method: POST
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}/Default.UpdateDatasources
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 205 — Reports_UpdateDatasourcesInGroup

## 1. Promoting a paginated report from test to production

A paginated report in a shared workspace currently reads from a test SQL Server and database. Once testing is complete, the data source owner calls this operation to repoint the named data source's `server` and `database` to the production values, which share the same schema.

## 2. Migrating after a server rename

A group workspace's SQL Server has been renamed as part of an infrastructure change. The data source owner updates the paginated report's connection details to the new server name, keeping the same database and schema.

## 3. Updating multiple data sources on one paginated report at once

A paginated report in a group workspace has two named data sources — one SQL and one Azure SQL — that both need new server and database values as part of a coordinated migration. The owner submits both updates in a single `updateDetails` array.
