---
plane: Fabric
spotultra_id: "679"
operation_id: Items_UpdatePaginatedReportDefinition
capability: reports/paginated-reports/update-paginated-report-definition
method: POST
path: /v1/workspaces/{workspaceId}/paginatedReports/{paginatedReportId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---
# Fabric 679 — Items_UpdatePaginatedReportDefinition

## Use this when

- You are replacing a paginated report's RDL content with a new version.
- You have the definition parts ready (from a prior get-definition call or freshly authored) and want to push them to the item.
