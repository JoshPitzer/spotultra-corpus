---
plane: Fabric
spotultra_id: "679"
operation_id: Items_UpdatePaginatedReportDefinition
capability: reports/paginated-reports/update-paginated-report-definition
method: POST
path: /v1/workspaces/{workspaceId}/paginatedReports/{paginatedReportId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---
# Fabric 679 — Items_UpdatePaginatedReportDefinition

## Commonly confused with

### Fabric 678 — Items_GetPaginatedReportDefinition

This operation replaces the paginated report's definition with new content. Fabric 678
reads the current definition.

Choose Fabric 678 when: you only want to read the current definition, not change it.
Choose this operation when: you are replacing the paginated report's content.

### Fabric 677 — Items_CreatePaginatedReport

This operation replaces the definition of an existing paginated report. Fabric 677 creates
a new paginated report with its initial definition.

Choose Fabric 677 when: the paginated report does not exist yet.
Choose this operation when: the paginated report already exists and you are replacing its content.

### Fabric 376 — Items_MoveItem

Fabric 376 changes the folder of an existing report within its workspace.

Choose Fabric 376 when: you need to move an existing report.
Choose this operation when: you need to replace the report's RDL content.
