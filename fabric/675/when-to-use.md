---
plane: Fabric
spotultra_id: "675"
operation_id: Items_DeletePaginatedReport
capability: reports/paginated-reports/delete-paginated-report
method: DELETE
path: /v1/workspaces/{workspaceId}/paginatedReports/{paginatedReportId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---
# Fabric 675 — Items_DeletePaginatedReport

## Use this when

- You want to permanently remove a paginated report from a workspace.
- You already have the paginated report's ID and have decided it should no longer exist.
- You are cleaning up test, staging, or decommissioned paginated reports.
