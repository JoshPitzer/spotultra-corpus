---
plane: PowerBI
spotultra_id: "284"
operation_id: Reports_GetExportToFileStatus
capability: reports/report-export/get-export-status
method: GET
path: /v1.0/myorg/reports/{reportId}/exports/{exportId}
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 284 — Reports_GetExportToFileStatus

## Use this when

- You've started an export-to-file job for a report in your own My workspace and need to know whether it's still running.
- You're polling a rendering job's progress to show a percent-complete indicator to a user.
- You need to confirm your report's export job reached `Succeeded` before trying to download the file.
- You need to detect that an export job for your own report has `Failed`, so you can retry or report the failure.
- You need the retrieval details (resource location, file extension, expiration time) for a finished export job before fetching the file.
