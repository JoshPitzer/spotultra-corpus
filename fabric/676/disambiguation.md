---
plane: Fabric
spotultra_id: "676"
operation_id: Items_GetPaginatedReport
capability: reports/paginated-reports/get-paginated-report
method: GET
path: /v1/workspaces/{workspaceId}/paginatedReports/{paginatedReportId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---
# Fabric 676 — Items_GetPaginatedReport

## Commonly confused with

### Fabric 555 — Items_ListPaginatedReports

This operation reads one paginated report by ID; sibling Fabric 555 lists every paginated report
in a workspace.

Choose Fabric 555 when: you want every paginated report in a workspace, not one specific report.
Choose this operation when: you already know which paginated report you want and have its ID.

### Fabric 675 — Items_DeletePaginatedReport

This operation is a read; sibling Fabric 675 permanently removes the paginated report instead.

Choose Fabric 675 when: you have decided to remove the paginated report, not just look at it.
Choose this operation when: you only want to see the paginated report's current properties.
