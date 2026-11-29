---
plane: Fabric
spotultra_id: "677"
operation_id: Items_CreatePaginatedReport
capability: reports/paginated-reports/create-paginated-report
method: POST
path: /v1/workspaces/{workspaceId}/paginatedReports
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---
# Fabric 677 — Items_CreatePaginatedReport

## 1. Publishing a paginated report from Report Builder

A report author publishes a prepared RDL file as a new paginated report by supplying its
display name and RDL definition part in the create request.

## 2. Automating paginated report provisioning as part of a workspace template

A platform team provisions a standard report in each new project workspace by supplying
the template's RDL content with the new report's display name.
