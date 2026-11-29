---
plane: PowerBI
spotultra_id: "202"
operation_id: Reports_CloneReportInGroup
capability: reports/report-lineage/clone
method: POST
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}/Clone
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 202 — Reports_CloneReportInGroup

## Use this when

- You need a second, independent copy of a report that lives in a specific team or shared workspace, under a new name, without touching the original.
- You want to duplicate a report from a group workspace and point the copy at a different dataset in one call, using the target dataset's ID.
- You want to duplicate a report from a group workspace into a different destination workspace, including moving the copy into your own My workspace by passing an empty GUID as the target workspace.
- You're building a template or "starter" report in a shared workspace and want to hand out independent copies to other workspaces or teams.
- You need to break a report's live connection by producing a cloned copy with a direct binding to a target dataset instead.
