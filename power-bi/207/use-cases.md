---
plane: PowerBI
spotultra_id: "207"
operation_id: Reports_ExportToFileInGroup
capability: reports/report-export/export-to-file
method: POST
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}/ExportTo
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 207 — Reports_ExportToFileInGroup

## 1. Generating a PDF snapshot of a team report for distribution

A workspace owner needs a PDF copy of a shared dashboard report to email to stakeholders. This operation starts an export-to-file job with `format: PDF` against the report in that workspace, to be picked up once the job completes.

## 2. Rendering a paginated report to Excel for a group workspace

A finance team keeps a paginated report in a shared workspace and needs the current run exported to XLSX with specific parameter values filled in. This operation starts the export job with `format: XLSX` and a `paginatedReportConfiguration` carrying the parameter values.

## 3. Exporting only selected pages of a workspace report as images

A workspace member needs just two specific pages of a report, with a particular bookmark applied, exported as PNG images rather than the whole report. This operation starts the job with `format: PNG` and a `powerBIReportConfiguration` naming those pages and the bookmark.
