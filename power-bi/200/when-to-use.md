---
plane: PowerBI
spotultra_id: "200"
operation_id: Reports_DeleteReportInGroup
capability: reports/reports/delete
method: DELETE
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 200 — Reports_DeleteReportInGroup

## Use this when

- You already know which report, in which named Power BI group, needs to be removed, and your integration uses the classic Power BI REST API.
- You're calling on behalf of an app using a service principal profile and need to delete a report from a team workspace it has access to.
- You need a straightforward, unconditional delete of a report in a group, without any soft-delete/hard-delete distinction to configure.
- You're cleaning up outdated reports from a shared team workspace as part of workspace housekeeping.
- You have the required `Report.ReadWrite.All` scope and need to remove a report from a workspace identified by its group ID.
