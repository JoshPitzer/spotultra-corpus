---
plane: Fabric
spotultra_id: "556"
operation_id: Items_UpdatePaginatedReport
capability: reports/paginated-reports/update
method: PATCH
path: /v1/workspaces/{workspaceId}/paginatedReports/{paginatedReportId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 556 — Items_UpdatePaginatedReport

## Commonly confused with

### Fabric 555 — Items_ListPaginatedReports

This operation reads: it returns every paginated report in a workspace with a `viewer` workspace role and the `Workspace.Read.All` or `Workspace.ReadWrite.All` scope, and it changes nothing.

Choose Fabric 555 when: the caller wants to see which paginated reports exist in a workspace, or find a report's ID before acting on it.
Choose this operation when: the caller already has a specific paginated report's ID and wants to change its display name or description.
