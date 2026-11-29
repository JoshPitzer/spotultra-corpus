---
plane: PowerBI
spotultra_id: "209"
operation_id: Reports_RebindReportInGroup
capability: reports/report-lineage/rebind
method: POST
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}/Rebind
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 209 — Reports_RebindReportInGroup

## Use this when

- A report in a group workspace needs to switch to an entirely different dataset, not just a repointed connection on its current one.
- You've built a replacement dataset and want an existing shared-workspace report to start using it in place of the old one, keeping the same report identity and URL.
- You need to replace a report's live connection to a dataset with a direct binding to a different target dataset.
- You're migrating a report to reference a dataset that lives in a different workspace, and you're fine with a shared dataset being created in the report's own workspace as a result.
- You're managing a non-paginated Power BI report's dataset association from a group workspace and need the swap done as a single call.
