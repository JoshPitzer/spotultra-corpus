---
plane: Fabric
spotultra_id: "675"
operation_id: Items_DeletePaginatedReport
capability: reports/paginated-reports/delete-paginated-report
method: DELETE
path: /v1/workspaces/{workspaceId}/paginatedReports/{paginatedReportId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---
# Fabric 675 — Items_DeletePaginatedReport

## 1. Removing a decommissioned paginated report

An administrator is retiring a legacy invoicing paginated report that a newer report has
replaced. They delete the old paginated report from the workspace so it no longer appears in
listings or consumes storage.

## 2. Cleaning up test artifacts after a migration

An engineer created several paginated reports while testing a migration script and now needs to
remove them from the workspace before handing it over. They delete each test paginated report by
its ID.
