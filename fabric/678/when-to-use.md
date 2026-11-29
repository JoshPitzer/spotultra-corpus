---
plane: Fabric
spotultra_id: "678"
operation_id: Items_GetPaginatedReportDefinition
capability: reports/paginated-reports/get-paginated-report-definition
method: POST
path: /v1/workspaces/{workspaceId}/paginatedReports/{paginatedReportId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---
# Fabric 678 — Items_GetPaginatedReportDefinition

## Use this when

- You need the actual RDL report content behind a paginated report, not just its display metadata.
- You are backing up, migrating, or inspecting a paginated report's definition.
- You will feed the returned definition into the update-definition operation on another paginated report.
