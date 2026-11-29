---
plane: PowerBI
spotultra_id: "281"
operation_id: Reports_RebindReport
capability: reports/report-lineage/rebind
method: POST
path: /v1.0/myorg/reports/{reportId}/Rebind
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 281 — Reports_RebindReport

## Use this when

- A report in your own My workspace needs to switch to an entirely different dataset, not just a repointed connection on its current one.
- You've built a replacement personal dataset and want an existing personal report to start using it in place of the old one, keeping the same report identity and URL.
- You need to replace a personal report's live connection to a dataset with a direct binding to a different target dataset.
- You're pointing a personal report at a dataset that lives in a different workspace, and you're fine with a shared dataset being created in My workspace as a result.
- You're managing a report's dataset association from your own My workspace and need the swap done as a single call.
