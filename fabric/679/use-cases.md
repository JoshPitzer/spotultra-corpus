---
plane: Fabric
spotultra_id: "679"
operation_id: Items_UpdatePaginatedReportDefinition
capability: reports/paginated-reports/update-paginated-report-definition
method: POST
path: /v1/workspaces/{workspaceId}/paginatedReports/{paginatedReportId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---
# Fabric 679 — Items_UpdatePaginatedReportDefinition

## 1. Publishing a revised report layout

A report author has edited a paginated report's RDL in Report Builder and needs to push the new
content to the existing workspace item, overriding what was there before. They send the RDL as
one `InlineBase64` part in `definition.parts` and leave `definition.format` out.

## 2. Restoring a saved report definition

A report maintainer uses a saved RDL definition to restore the previous layout of an existing
paginated report, sending its parts and leaving out any `format` the saved definition holds.
