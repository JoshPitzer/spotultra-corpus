---
plane: Fabric
spotultra_id: "678"
operation_id: Items_GetPaginatedReportDefinition
capability: reports/paginated-reports/get-paginated-report-definition
method: POST
path: /v1/workspaces/{workspaceId}/paginatedReports/{paginatedReportId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---
# Fabric 678 — Items_GetPaginatedReportDefinition

## Commonly confused with

### Fabric 676 — Items_GetPaginatedReport

This operation returns the paginated report's underlying RDL definition (its report file
content); sibling Fabric 676 returns only its metadata properties (display name, description,
tags), not the report content itself.

Choose Fabric 676 when: you only need the paginated report's metadata, not its report definition file.
Choose this operation when: you need the actual RDL report definition content.

### Fabric 679 — Items_UpdatePaginatedReportDefinition

This operation reads the current definition; sibling Fabric 679 replaces it with a new one.

Choose Fabric 679 when: you are changing the paginated report's content, not reading it.
Choose this operation when: you want to read the paginated report's current definition.
