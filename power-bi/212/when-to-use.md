---
plane: PowerBI
spotultra_id: "212"
operation_id: Reports_GetExportToFileStatusInGroup
capability: reports/report-export/get-export-status
method: GET
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}/exports/{exportId}
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 212 — Reports_GetExportToFileStatusInGroup

## Use this when

- You've started an export-to-file job for a report in a specific team or shared workspace and need to know whether it's still running.
- You're polling a rendering job's progress to show a percent-complete indicator to a user.
- You need to confirm a workspace report's export job reached `Succeeded` before trying to download the file.
- You need to detect that an export job for a workspace report has `Failed`, so you can retry or report the failure.
- You need the retrieval details (resource location, file extension, expiration time) for a finished export job before fetching the file.
