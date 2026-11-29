---
plane: PowerBI
spotultra_id: "274"
operation_id: Reports_DeleteReport
capability: reports/reports/delete
method: DELETE
path: /v1.0/myorg/reports/{reportId}
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 274 — Reports_DeleteReport

## Use this when

- You need to delete a report from your own personal My Workspace, and your integration uses the classic Power BI REST API.
- You don't have (and don't need) a group/workspace ID because the report lives in My Workspace, not a named team workspace.
- You want a straightforward, unconditional delete of a personal report, without any soft-delete/hard-delete distinction to configure.
- You're cleaning up test reports or drafts that only ever existed in your own My Workspace.
- You have the required `Report.ReadWrite.All` scope and the report's ID, and want it removed from My Workspace in one call.
