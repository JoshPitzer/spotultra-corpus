---
plane: PowerBI
spotultra_id: "278"
operation_id: Reports_UpdateDatasources
capability: reports/report-lineage/update-datasources
method: POST
path: /v1.0/myorg/reports/{reportId}/Default.UpdateDatasources
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 278 — Reports_UpdateDatasources

## Use this when

- A paginated report in your own My workspace needs to point at a new SQL server or database that has the exact same schema as the one it currently uses.
- You're promoting a personal paginated report from a test database to a production database with an identical schema.
- You own the data source of a personal paginated report and need to update its connection target after an infrastructure move.
- You need to update several named data sources on the same My-workspace paginated report to new servers or databases in a single call.
- You need to repoint a personal paginated report's data source without touching its gateway binding or which dataset any companion Power BI report is bound to.
