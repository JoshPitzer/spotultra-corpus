---
plane: PowerBI
spotultra_id: "285"
operation_id: Reports_GetFileOfExportToFile
capability: reports/report-export/get-export-file
method: GET
path: /v1.0/myorg/reports/{reportId}/exports/{exportId}/file
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 285 — Reports_GetFileOfExportToFile

## Commonly confused with

### PowerBI 213 — Reports_GetFileOfExportToFileInGroup

This sibling addresses the same resource within an explicit named workspace using `groupId`. The individual route omits that parameter and also accepted an independently verified accessible named-workspace resource. Choose PowerBI 213 when the request should name the workspace explicitly; caller permissions still apply.


### PowerBI 212 — Reports_GetExportToFileStatusInGroup

This checks a group-workspace export job's status, not a My-workspace one, and does not return a file.

Choose PowerBI 212 when: you need to find out whether a group-workspace export job has finished.
Choose this operation when: a My-workspace export job has already succeeded and you need the rendered file itself.

### PowerBI 284 — Reports_GetExportToFileStatus

This checks the job's STATUS for a My-workspace report rather than downloading the completed FILE; it's used before this operation, not instead of it.

Choose PowerBI 284 when: you need to find out whether a My-workspace export job has finished or its percentage complete.
Choose this operation when: the My-workspace export job has already succeeded and you need the rendered file itself.

### PowerBI 207 — Reports_ExportToFileInGroup

This starts an export job for a group-workspace report; it does not retrieve any file and is not scoped to My workspace.

Choose PowerBI 207 when: you need to start a new export-to-file job for a group-workspace report.
Choose this operation when: a job you already started for a My-workspace report has succeeded and you need its file.

### PowerBI 280 — Reports_ExportToFile

This starts the export job that this operation later downloads the result of, for a My-workspace report; it does not retrieve any file itself.

Choose PowerBI 280 when: you need to start a new export-to-file job for a My-workspace report.
Choose this operation when: a job you already started for a My-workspace report has succeeded and you need its file.

### PowerBI 206 — Reports_ExportReportInGroup

This returns a report's own .pbix/.rdl file directly and synchronously in one call, for a group-workspace report; it has no job and no separate download step.

Choose PowerBI 206 when: you want the report's raw .pbix/.rdl file itself, with no job involved, for a group-workspace report.
Choose this operation when: you need the rendered file produced by an already-completed export-to-file job for a My-workspace report.

### PowerBI 279 — Reports_ExportReport

This returns a report's own .pbix/.rdl file directly and synchronously, for a report in My workspace like this operation, but it has no job and no separate download step, unlike this operation.

Choose PowerBI 279 when: you want the report's raw .pbix/.rdl file itself, with no job involved, from My workspace.
Choose this operation when: you need the rendered file produced by an already-completed export-to-file job for a My-workspace report.
