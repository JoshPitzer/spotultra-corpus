---
plane: Fabric
spotultra_id: "556"
operation_id: Items_UpdatePaginatedReport
capability: reports/paginated-reports/update
method: PATCH
path: /v1/workspaces/{workspaceId}/paginatedReports/{paginatedReportId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 556 — Items_UpdatePaginatedReport

## Use this when

- You need to rename a paginated report without republishing it.
- You want to change or add a description to an existing paginated report.
- You're standardizing naming conventions for paginated reports and need to update display names one at a time.
- You need to correct a typo in a paginated report's display name or description after it was published.
- You want to update a paginated report's metadata programmatically as part of a governance or documentation workflow.
