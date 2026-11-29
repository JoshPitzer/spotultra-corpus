---
plane: PowerBI
spotultra_id: "284"
operation_id: Reports_GetExportToFileStatus
capability: reports/report-export/get-export-status
method: GET
path: /v1.0/myorg/reports/{reportId}/exports/{exportId}
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 284 — Reports_GetExportToFileStatus

## 1. Polling a PDF export job for a personal report

After starting a PDF export for a report in My workspace, an automated flow calls this operation every few seconds to check whether the job's `status` has reached `Succeeded` before attempting to fetch the file.

## 2. Showing export progress to a user

A person exporting a large personal paginated report to Excel wants to see a progress indicator. This operation's `percentComplete` field is read repeatedly to update that indicator until the job finishes.

## 3. Detecting a failed export job

A personal report's export job unexpectedly stops progressing. This operation's `status` field is checked and found to be `Failed`, letting the caller decide to retry the export rather than waiting indefinitely.
