---
plane: PowerBI
spotultra_id: "276"
operation_id: Reports_CloneReport
capability: reports/report-lineage/clone
method: POST
path: /v1.0/myorg/reports/{reportId}/Clone
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 276 — Reports_CloneReport

## Use this when

- You need a second, independent copy of a report that lives in your own My workspace, under a new name, without touching the original.
- You want to duplicate a personal report and point the copy at a different dataset in one call, using the target dataset's ID.
- You want to move a duplicate of a personal report into a different destination workspace instead of leaving it in My workspace.
- You're iterating on a personal report design and want to branch off a safe copy before making changes.
- You need to break a personal report's live connection by producing a cloned copy with a direct binding to a target dataset instead.
