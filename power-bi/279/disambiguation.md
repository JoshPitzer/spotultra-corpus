---
plane: PowerBI
spotultra_id: "279"
operation_id: Reports_ExportReport
capability: reports/report-export/export
method: GET
path: /v1.0/myorg/reports/{reportId}/Export
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 279 — Reports_ExportReport

## Commonly confused with

### PowerBI 206 — Reports_ExportReportInGroup

This exports the identical .pbix/.rdl file directly, but for a report in a specific named group workspace rather than My workspace, and it additionally supports the `downloadType` query parameter and service principal profile calls.

Choose PowerBI 206 when: the report lives in a specific named group workspace.
Choose this operation when: the report lives in your own personal My workspace.

### PowerBI 207 — Reports_ExportToFileInGroup

This starts the newer asynchronous export flow, which renders a report into formats such as PDF, PPTX, or PNG through a tracked job, rather than returning the report's own .pbix/.rdl file directly. It is scoped to a specific named group, not My workspace.

Choose PowerBI 207 when: you need a rendered output format for a report in a specific group workspace via a tracked job.
Choose this operation when: you need the report's raw .pbix/.rdl file, synchronously, from your own My workspace.

### PowerBI 280 — Reports_ExportToFile

This starts the same newer asynchronous rendering flow as PowerBI 207, also scoped to My workspace like this operation, but it is a different mechanism: it renders the report into a requested file format through a tracked job rather than returning the .pbix/.rdl file directly.

Choose PowerBI 280 when: you need a rendered output format (PDF, PPTX, image, or a paginated-report format) for a My-workspace report via a tracked job.
Choose this operation when: you need the report's raw .pbix/.rdl file, synchronously, in one call.

### PowerBI 212 — Reports_GetExportToFileStatusInGroup

This polls the status of an asynchronous export-to-file job for a group-workspace report; it does not export anything itself and is unrelated to this operation's direct download.

Choose PowerBI 212 when: you've started an asynchronous export-to-file job for a group-workspace report and need to check its status.
Choose this operation when: you want the report's .pbix/.rdl file directly, in a single call, for a My-workspace report.

### PowerBI 284 — Reports_GetExportToFileStatus

This polls the status of an asynchronous export-to-file job for a report in My workspace, the job started by that operation, not this one.

Choose PowerBI 284 when: you've started an asynchronous export-to-file job for a My-workspace report and need its status.
Choose this operation when: you want the report's .pbix/.rdl file directly, with no job to poll.

### PowerBI 213 — Reports_GetFileOfExportToFileInGroup

This downloads the completed file from an asynchronous export-to-file job for a group-workspace report, once that job's status is Succeeded; it returns whatever rendered format the job produced, not necessarily .pbix/.rdl.

Choose PowerBI 213 when: an export-to-file job for a group-workspace report has succeeded and you need to retrieve the file it produced.
Choose this operation when: you want the report's own .pbix/.rdl file directly, for a My-workspace report, with no job and no separate download step.

### PowerBI 285 — Reports_GetFileOfExportToFile

This downloads the completed file from an asynchronous export-to-file job for a My-workspace report, once that job's status is Succeeded, rather than returning the report's .pbix/.rdl file directly in one call.

Choose PowerBI 285 when: an export-to-file job for a My-workspace report has succeeded and you need to retrieve the rendered file it produced.
Choose this operation when: you want the report's own .pbix/.rdl file directly, synchronously, with no job involved.
