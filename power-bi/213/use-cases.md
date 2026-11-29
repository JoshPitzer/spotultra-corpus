---
plane: PowerBI
spotultra_id: "213"
operation_id: Reports_GetFileOfExportToFileInGroup
capability: reports/report-export/get-export-file
method: GET
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}/exports/{exportId}/file
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 213 — Reports_GetFileOfExportToFileInGroup

## 1. Downloading a finished PDF export of a team report

After polling confirms a workspace report's export job status is `Succeeded`, this operation retrieves the actual PDF file that was rendered, ready to attach to an email or store.

## 2. Retrieving a completed paginated report export

A finance team's paginated report export to XLSX has finished processing in a shared workspace. This operation fetches the finished Excel file from that completed job.

## 3. Pulling down a rendered set of report pages

An export job that rendered specific pages of a workspace report as images has completed. This operation downloads that rendered file so it can be reviewed or shared.
