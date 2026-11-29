---
plane: PowerBI
spotultra_id: "213"
operation_id: Reports_GetFileOfExportToFileInGroup
capability: reports/report-export/get-export-file
method: GET
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}/exports/{exportId}/file
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 213 — Reports_GetFileOfExportToFileInGroup

## Use this when

- An export-to-file job you started for a report in a specific team or shared workspace has finished, and you're ready to retrieve the rendered file.
- You've confirmed a workspace report's export job status is `Succeeded` and now need the actual PDF, PPTX, image, or other rendered output.
- You're downloading a paginated report's rendered Excel, Word, CSV, XML, or MHTML output from a group workspace after its export job completed.
- You need to fetch the final output of a workspace report export that was configured with specific pages, bookmarks, or filters.
- You're finishing an automated export flow for a workspace report and need the last step: pulling down the finished file.
