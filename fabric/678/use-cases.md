---
plane: Fabric
spotultra_id: "678"
operation_id: Items_GetPaginatedReportDefinition
capability: reports/paginated-reports/get-paginated-report-definition
method: POST
path: /v1/workspaces/{workspaceId}/paginatedReports/{paginatedReportId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---
# Fabric 678 — Items_GetPaginatedReportDefinition

## 1. Exporting a paginated report's RDL for backup

Before making risky changes, a report author retrieves the current paginated report definition
so they have a backup of the exact RDL content to restore from if needed.

## 2. Migrating a paginated report definition to another workspace

A platform engineer reads a paginated report's definition from one workspace so it can be
recreated with the same content in a different workspace via a create-with-definition style
flow.
