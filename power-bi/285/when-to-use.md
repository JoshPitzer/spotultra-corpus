---
plane: PowerBI
spotultra_id: "285"
operation_id: Reports_GetFileOfExportToFile
capability: reports/report-export/get-export-file
method: GET
path: /v1.0/myorg/reports/{reportId}/exports/{exportId}/file
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 285 — Reports_GetFileOfExportToFile

## Use this when

- An export-to-file job you started for a report in your own My workspace has finished, and you're ready to retrieve the rendered file.
- You've confirmed your report's export job status is `Succeeded` and now need the actual PDF, PPTX, image, or other rendered output.
- You're downloading a personal paginated report's rendered Excel, Word, CSV, XML, or MHTML output after its export job completed.
- You need to fetch the final output of a personal report export that was configured with specific pages, bookmarks, or filters.
- You're finishing an automated export flow for your own report and need the last step: pulling down the finished file.
