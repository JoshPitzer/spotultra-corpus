---
plane: PowerBI
spotultra_id: "207"
operation_id: Reports_ExportToFileInGroup
capability: reports/report-export/export-to-file
method: POST
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}/ExportTo
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 207 — Reports_ExportToFileInGroup

## Use this when

- You need a report from a specific team or shared workspace rendered as a PDF, PowerPoint, or image, rather than its raw .pbix/.rdl file.
- You're building an automated distribution flow that generates a PDF or PPTX snapshot of a workspace report on a schedule.
- You need a paginated report from a group workspace rendered to Excel, Word, CSV, XML, or MHTML.
- You want to export only specific pages or apply a bookmark, filter, or a different bound dataset before rendering a workspace report.
- You need to apply row-level-security identities or paginated-report parameters as part of generating the export.
- You're prepared to track the resulting job's status and then download the finished file as separate steps.
