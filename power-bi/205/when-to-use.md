---
plane: PowerBI
spotultra_id: "205"
operation_id: Reports_UpdateDatasourcesInGroup
capability: reports/report-lineage/update-datasources
method: POST
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}/Default.UpdateDatasources
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 205 — Reports_UpdateDatasourcesInGroup

## Use this when

- A paginated report in a group workspace needs to point at a new SQL server or database that has the exact same schema as the one it currently uses.
- You're promoting a group-workspace paginated report from a test database to a production database with an identical schema.
- You own the data source of a paginated report in a shared workspace and need to update its connection target after an infrastructure move.
- You need to update several named data sources on the same group-workspace paginated report to new servers or databases in a single call.
- You need to repoint a paginated report's data source without touching its gateway binding or which dataset any companion Power BI report is bound to.
