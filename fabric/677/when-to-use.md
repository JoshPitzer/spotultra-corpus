---
plane: Fabric
spotultra_id: "677"
operation_id: Items_CreatePaginatedReport
capability: reports/paginated-reports/create-paginated-report
method: POST
path: /v1/workspaces/{workspaceId}/paginatedReports
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---
# Fabric 677 — Items_CreatePaginatedReport

## Use this when

- You want to publish a new paginated report from prepared RDL content in a Fabric workspace.
- You want to specify a folder in that workspace as part of the create request using `folderId`.
