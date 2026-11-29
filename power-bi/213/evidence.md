---
plane: PowerBI
spotultra_id: "213"
operation_id: Reports_GetFileOfExportToFileInGroup
capability: reports/report-export/get-export-file
method: GET
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}/exports/{exportId}/file
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 213 — Reports_GetFileOfExportToFileInGroup

## Spec source

`tools/sources/authoring/reports/actions/report-export.json` — the operation located by `"x-spotultra-spotultra-id": "213"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/reports/actions/report-export.json` (spec record)

Returns the file from the Export to File In Group job for the specified report from the specified workspace. (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}/exports/{exportId}/file"]["get"].summary`)
Permissions: this API call can be called by a service principal profile. (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}/exports/{exportId}/file"]["get"].description`)
Required Scope: Report.ReadWrite.All or Report.Read.All. (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}/exports/{exportId}/file"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/reports/get-file-of-export-to-file-in-group

Interface: `GET https://api.powerbi.com/v1.0/myorg/groups/{groupId}/reports/{reportId}/exports/{exportId}/file`.
Response: `200 OK`, media types `application/*`, `image/*`, `text/csv`, `text/xml`, `multipart/related`; body is the exported file.
This page does not state a required job status precondition itself, but the related status-polling page for this same flow states that the file should be retrieved once the export job's status is 'Succeeded'.
The operation is not marked deprecated in either the spec or this documentation page.
