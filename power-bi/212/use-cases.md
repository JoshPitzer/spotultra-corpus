---
plane: PowerBI
spotultra_id: "212"
operation_id: Reports_GetExportToFileStatusInGroup
capability: reports/report-export/get-export-status
method: GET
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}/exports/{exportId}
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 212 — Reports_GetExportToFileStatusInGroup

## 1. Polling a PDF export job for a workspace report

After starting a PDF export for a report in a shared workspace, an automated flow calls this operation every few seconds to check whether the job's `status` has reached `Succeeded` before attempting to fetch the file.

## 2. Showing export progress to a user

A person exporting a large paginated report from a group workspace to Excel wants to see a progress indicator. This operation's `percentComplete` field is read repeatedly to update that indicator until the job finishes.

## 3. Detecting a failed export job

A workspace report's export job unexpectedly stops progressing. This operation's `status` field is checked and found to be `Failed`, letting the caller decide to retry the export rather than waiting indefinitely.
