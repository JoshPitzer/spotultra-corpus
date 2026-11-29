---
plane: Fabric
spotultra_id: "676"
operation_id: Items_GetPaginatedReport
capability: reports/paginated-reports/get-paginated-report
method: GET
path: /v1/workspaces/{workspaceId}/paginatedReports/{paginatedReportId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---
# Fabric 676 — Items_GetPaginatedReport

## Use this when

- You already have a paginated report's ID and want its current display name, description, or other properties.
- You want to confirm a paginated report exists before acting on it further.
- You want to see which tags, sensitivity label, or default identity a paginated report carries.
