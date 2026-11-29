---
plane: PowerBI
spotultra_id: "36"
operation_id: Reports_GetReportsInGroupAsAdmin
capability: tenant-inventory-audit/admin-group-contents/reports
method: GET
path: /v1.0/myorg/admin/groups/{groupId}/reports
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 36 — Reports_GetReportsInGroupAsAdmin

## Use this when

- As a tenant administrator, you need to see every report that exists in a specific workspace, without being a member of that workspace.
- You are auditing a workspace's Power BI content and need the report inventory as part of that audit.
- You need to tell paginated reports apart from Power BI reports in a workspace using the `reportType` field.
- You need to identify which reports in a workspace are published as part of an app, or trace an app report back to its original report via `originalReportObjectId`.
- You need a report's dataset ID, creation date, or last-modified details from the tenant-admin view of a workspace.
- You are narrowing down or paging through a workspace's reports using OData filtering, top, and skip parameters as part of a larger tenant-wide sweep.
