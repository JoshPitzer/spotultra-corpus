---
plane: PowerBI
spotultra_id: "207"
operation_id: Reports_ExportToFileInGroup
capability: reports/report-export/export-to-file
method: POST
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}/ExportTo
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 207 — Reports_ExportToFileInGroup

## Commonly confused with

### PowerBI 280 — Reports_ExportToFile

This starts the identical asynchronous rendering flow and format options, but for a report in the caller's own My workspace rather than a specific named group.

Choose PowerBI 280 when: the report lives in your own personal My workspace.
Choose this operation when: the report lives in a specific named group workspace.

### PowerBI 206 — Reports_ExportReportInGroup

This returns the report's own .pbix/.rdl file directly and synchronously in one call, rather than starting a job that renders it into a requested format such as PDF or PPTX. It is scoped to a group workspace, like this operation.

Choose PowerBI 206 when: you need the report's raw .pbix/.rdl file itself, synchronously, for a group-workspace report.
Choose this operation when: you need a rendered output format (PDF, PPTX, image, or a paginated-report format) for a group-workspace report.

### PowerBI 279 — Reports_ExportReport

This returns the report's own .pbix/.rdl file directly and synchronously, for a report in My workspace rather than a group.

Choose PowerBI 279 when: you need the report's raw .pbix/.rdl file itself, synchronously, from your own My workspace.
Choose this operation when: you need a rendered output format for a report in a specific group workspace.

### PowerBI 212 — Reports_GetExportToFileStatusInGroup

This checks the status of the export job this operation starts, for a group-workspace report; it does not start a new job.

Choose PowerBI 212 when: you've already started an export-to-file job for a group-workspace report and need to check whether it has finished.
Choose this operation when: you need to start a new export-to-file job for a group-workspace report.

### PowerBI 284 — Reports_GetExportToFileStatus

This checks the status of an export-to-file job for a My-workspace report; it does not start a new job and is not scoped to a group.

Choose PowerBI 284 when: you've started an export-to-file job for a My-workspace report and need its status.
Choose this operation when: you need to start a new export-to-file job for a group-workspace report.

### PowerBI 213 — Reports_GetFileOfExportToFileInGroup

This downloads the file once the job this operation starts has succeeded, for a group-workspace report; it does not start a new job.

Choose PowerBI 213 when: an export-to-file job for a group-workspace report has succeeded and you need to retrieve the rendered file.
Choose this operation when: you need to start a new export-to-file job for a group-workspace report.

### PowerBI 285 — Reports_GetFileOfExportToFile

This downloads the completed file from an export-to-file job for a My-workspace report; it does not start a new job and is not scoped to a group.

Choose PowerBI 285 when: an export-to-file job for a My-workspace report has succeeded and you need to retrieve the rendered file.
Choose this operation when: you need to start a new export-to-file job for a group-workspace report.
