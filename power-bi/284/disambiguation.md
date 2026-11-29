---
plane: PowerBI
spotultra_id: "284"
operation_id: Reports_GetExportToFileStatus
capability: reports/report-export/get-export-status
method: GET
path: /v1.0/myorg/reports/{reportId}/exports/{exportId}
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 284 — Reports_GetExportToFileStatus

## Commonly confused with

### PowerBI 212 — Reports_GetExportToFileStatusInGroup

This checks the identical status-polling capability, but for an export job on a report in a specific named group workspace rather than My workspace, and it additionally supports service principal profile calls.

Choose PowerBI 212 when: the export job belongs to a report in a specific named group workspace.
Choose this operation when: the export job belongs to a report in your own personal My workspace.

### PowerBI 207 — Reports_ExportToFileInGroup

This starts a new export job for a group-workspace report, rather than checking an existing job's status.

Choose PowerBI 207 when: you need to start a new export-to-file job for a group-workspace report.
Choose this operation when: you've already started a job for a My-workspace report and need to know its status.

### PowerBI 280 — Reports_ExportToFile

This starts a new export job for a My-workspace report, rather than checking an existing one's status.

Choose PowerBI 280 when: you need to start a new export-to-file job for a My-workspace report.
Choose this operation when: you've already started a job for a My-workspace report and need to know its status.

### PowerBI 206 — Reports_ExportReportInGroup

This returns a report's own .pbix/.rdl file directly and synchronously in one call; there is no job and nothing to poll, for a group-workspace report.

Choose PowerBI 206 when: you want the report's raw .pbix/.rdl file itself, with no job involved, for a group-workspace report.
Choose this operation when: you're tracking the status of an already-started export-to-file job for a My-workspace report.

### PowerBI 279 — Reports_ExportReport

This returns a report's own .pbix/.rdl file directly and synchronously, for a report in My workspace; there is no job and nothing to poll.

Choose PowerBI 279 when: you want the report's raw .pbix/.rdl file itself, with no job involved, from My workspace.
Choose this operation when: you're tracking the status of an already-started export-to-file job for a My-workspace report.

### PowerBI 213 — Reports_GetFileOfExportToFileInGroup

This downloads the completed file from a group-workspace export job once it has succeeded, rather than reporting a job's status.

Choose PowerBI 213 when: a group-workspace export job's status has already reached `Succeeded` and you need to retrieve the file.
Choose this operation when: you need to find out whether a My-workspace export job has finished, or its percentage complete.

### PowerBI 285 — Reports_GetFileOfExportToFile

This downloads the completed FILE from a My-workspace export job once it has succeeded, rather than reporting the job's STATUS.

Choose PowerBI 285 when: a My-workspace export job's status has already reached `Succeeded` and you need to retrieve the file.
Choose this operation when: you need to find out whether the job has finished, or what percentage complete it is.
