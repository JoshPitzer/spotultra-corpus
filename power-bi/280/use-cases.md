---
plane: PowerBI
spotultra_id: "280"
operation_id: Reports_ExportToFile
capability: reports/report-export/export-to-file
method: POST
path: /v1.0/myorg/reports/{reportId}/ExportTo
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 280 — Reports_ExportToFile

## 1. Generating a PDF snapshot of a personal report for distribution

A report owner needs a PDF copy of a personal dashboard report in My workspace to send to a colleague. This operation starts an export-to-file job with `format: PDF`, to be picked up once the job completes.

## 2. Rendering a personal paginated report to Excel

A user keeps a paginated report in My workspace and needs the current run exported to XLSX with specific parameter values filled in. This operation starts the export job with `format: XLSX` and a `paginatedReportConfiguration` carrying the parameter values.

## 3. Exporting only selected pages of a personal report as images

A user needs just two specific pages of a personal report, with a particular bookmark applied, exported as PNG images rather than the whole report. This operation starts the job with `format: PNG` and a `powerBIReportConfiguration` naming those pages and the bookmark.
