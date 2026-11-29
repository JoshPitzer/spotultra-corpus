---
plane: PowerBI
spotultra_id: "285"
operation_id: Reports_GetFileOfExportToFile
capability: reports/report-export/get-export-file
method: GET
path: /v1.0/myorg/reports/{reportId}/exports/{exportId}/file
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 285 — Reports_GetFileOfExportToFile

## 1. Downloading a finished PDF export of a personal report

After polling confirms a My-workspace report's export job status is `Succeeded`, this operation retrieves the actual PDF file that was rendered, ready to save or share.

## 2. Retrieving a completed personal paginated report export

A user's paginated report export to XLSX has finished processing in My workspace. This operation fetches the finished Excel file from that completed job.

## 3. Pulling down a rendered set of report pages

An export job that rendered specific pages of a personal report as images has completed. This operation downloads that rendered file so it can be reviewed or shared.
