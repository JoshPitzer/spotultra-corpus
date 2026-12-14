---
plane: PowerBI
spotultra_id: "280"
operation_id: Reports_ExportToFile
capability: reports/report-export/export-to-file
method: POST
path: /v1.0/myorg/reports/{reportId}/ExportTo
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 280 — Reports_ExportToFile

## Use this when

- You need a report you can access rendered as a PDF, PowerPoint, or image, rather than its raw .pbix/.rdl file.
- You're building an automated flow that generates a PDF or PPTX snapshot of an accessible report on a schedule.
- You need a paginated report you can access rendered to Excel, Word, CSV, XML, or MHTML.
- You want to export only specific pages or apply a bookmark, filter, or a different bound dataset before rendering an accessible report.
- You need to apply row-level-security identities or paginated-report parameters as part of generating the export.
- You're prepared to track the resulting job's status and then download the finished file as separate steps.
