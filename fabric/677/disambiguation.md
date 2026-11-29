---
plane: Fabric
spotultra_id: "677"
operation_id: Items_CreatePaginatedReport
capability: reports/paginated-reports/create-paginated-report
method: POST
path: /v1/workspaces/{workspaceId}/paginatedReports
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---
# Fabric 677 — Items_CreatePaginatedReport

## Commonly confused with

### Fabric 675 — Items_DeletePaginatedReport

This operation adds a new paginated report; sibling Fabric 675 removes an existing one.

Choose Fabric 675 when: you want to remove a paginated report, not add one.
Choose this operation when: you want a brand-new paginated report in the workspace.

### Fabric 679 — Items_UpdatePaginatedReportDefinition

This operation creates a paginated report with its initial RDL definition. Fabric 679 replaces
the definition of an existing paginated report.

Choose Fabric 679 when: you are replacing an existing report's content.
Choose this operation when: you are creating a paginated report from an RDL definition.

### Fabric 376 — Items_MoveItem

The create request accepts an optional `folderId`. Fabric 376 changes the folder of an item
that already exists in the workspace.

Choose Fabric 376 when: you are moving an existing report within its workspace.
Choose this operation when: you are creating a report and want to specify its initial folder.
