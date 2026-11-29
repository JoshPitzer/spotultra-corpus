---
plane: Fabric
spotultra_id: "675"
operation_id: Items_DeletePaginatedReport
capability: reports/paginated-reports/delete-paginated-report
method: DELETE
path: /v1/workspaces/{workspaceId}/paginatedReports/{paginatedReportId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---
# Fabric 675 — Items_DeletePaginatedReport

## Commonly confused with

### Fabric 556 — Items_UpdatePaginatedReport

This operation permanently removes a paginated report; sibling Fabric 556 changes a paginated
report's display name or description without removing it.

Choose Fabric 556 when: you want to rename or redescribe a paginated report, not remove it.
Choose this operation when: you want the paginated report gone entirely.

### Fabric 676 — Items_GetPaginatedReport

This operation removes a paginated report; sibling Fabric 676 reads one without changing
anything.

Choose Fabric 676 when: you just want to look up a paginated report's properties.
Choose this operation when: you have decided to remove the paginated report permanently.
