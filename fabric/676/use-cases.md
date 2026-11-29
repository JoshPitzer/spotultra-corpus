---
plane: Fabric
spotultra_id: "676"
operation_id: Items_GetPaginatedReport
capability: reports/paginated-reports/get-paginated-report
method: GET
path: /v1/workspaces/{workspaceId}/paginatedReports/{paginatedReportId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---
# Fabric 676 — Items_GetPaginatedReport

## 1. Confirming a paginated report's current metadata before an update

Before renaming a paginated report, an engineer first reads its current properties to confirm
they have the right item and see its existing display name and description.

## 2. Verifying a paginated report exists after a create

After creating a paginated report, an automation script polls this operation with the returned
ID to confirm the item is now visible and inspect its properties.
