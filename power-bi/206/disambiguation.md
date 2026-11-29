---
plane: PowerBI
spotultra_id: "206"
operation_id: Reports_ExportReportInGroup
capability: reports/report-export/export
method: GET
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}/Export
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 206 — Reports_ExportReportInGroup

## Commonly confused with

### PowerBI 279 — Reports_ExportReport

This exports the identical .pbix/.rdl file directly, but for a report in the caller's own My workspace rather than a specific named group.

Choose PowerBI 279 when: the report lives in your own personal My workspace.
Choose this operation when: the report lives in a specific named group workspace.

### PowerBI 207 — Reports_ExportToFileInGroup

This starts the newer asynchronous export flow, which renders the report into formats such as PDF, PPTX, or PNG through a tracked job, rather than returning the report's own .pbix/.rdl file directly in one call. It is still scoped to a specific named group.

Choose PowerBI 207 when: you need a rendered output format (PDF, PPTX, image, or a paginated-report format) rather than the report's raw .pbix/.rdl file, for a report in a specific group workspace.
Choose this operation when: you need the report's actual .pbix or .rdl file, synchronously, from a specific group workspace.

### PowerBI 280 — Reports_ExportToFile

This starts the same newer asynchronous rendering flow as PowerBI 207, scoped to My workspace instead of a group.

Choose PowerBI 280 when: you need a rendered output format for a report in your own My workspace via a tracked job.
Choose this operation when: you need the report's raw .pbix/.rdl file, synchronously, from a specific group workspace.

### PowerBI 212 — Reports_GetExportToFileStatusInGroup

This polls the status of an export job started by the asynchronous ExportToFile flow; it does not export anything itself and has nothing to do with this operation's direct, synchronous download.

Choose PowerBI 212 when: you've already started an asynchronous export-to-file job for a group-workspace report and need to check whether it has finished.
Choose this operation when: you want the report's .pbix/.rdl file directly, in a single call, with no job to poll.

### PowerBI 284 — Reports_GetExportToFileStatus

This polls the status of an asynchronous export-to-file job for a report in My workspace; it does not perform any export on its own.

Choose PowerBI 284 when: you've started an asynchronous export-to-file job for a My-workspace report and need its status.
Choose this operation when: you want the report's .pbix/.rdl file directly, in a single call, for a group-workspace report.

### PowerBI 213 — Reports_GetFileOfExportToFileInGroup

This downloads the completed file from an asynchronous export-to-file job for a group-workspace report; it cannot be called until that job's status is Succeeded, and it returns whatever rendered format the job produced, not necessarily .pbix/.rdl.

Choose PowerBI 213 when: an export-to-file job for a group-workspace report has succeeded and you need to retrieve the rendered file it produced.
Choose this operation when: you want the report's own .pbix/.rdl file directly, with no job and no separate download step.

### PowerBI 285 — Reports_GetFileOfExportToFile

This downloads the completed file from an asynchronous export-to-file job for a My-workspace report, once that job has succeeded.

Choose PowerBI 285 when: an export-to-file job for a My-workspace report has succeeded and you need to retrieve the rendered file it produced.
Choose this operation when: you want the report's own .pbix/.rdl file directly, for a report in a specific group workspace.
