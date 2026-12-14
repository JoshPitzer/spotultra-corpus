---
plane: PowerBI
spotultra_id: "285"
operation_id: Reports_GetFileOfExportToFile
capability: reports/report-export/get-export-file
method: GET
path: /v1.0/myorg/reports/{reportId}/exports/{exportId}/file
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 285 — Reports_GetFileOfExportToFile

## Spec source

`tools/sources/authoring/reports/actions/report-export.json` — the operation located by `"x-spotultra-spotultra-id": "285"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/reports/actions/report-export.json` (spec record)

Returns the file from the Export to File job for the specified report from **My workspace**. (`paths["/v1.0/myorg/reports/{reportId}/exports/{exportId}/file"]["get"].summary`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/reports/get-file-of-export-to-file

Required Scope: Report.ReadWrite.All or Report.Read.All. Unlike the group-scoped variant of this operation, this page states no permissions section allowing service principal profile calls.
Interface: `GET https://api.powerbi.com/v1.0/myorg/reports/{reportId}/exports/{exportId}/file`.
Response: `200 OK`, media types `application/*`, `image/*`, `text/csv`, `text/xml`, `multipart/related`; body is the exported file.
This page does not state a required job status precondition itself, but the related status-polling page for this same flow states that the file should be retrieved once the export job's status is 'Succeeded'.
The operation is not marked deprecated in either the spec or this documentation page.

## Observed route scope

Independent live verification compared this individual route with named-workspace inventory and its group-scoped read for the same resource. The individual request succeeded for the verified named-workspace resource. The source summary describes My Workspace; the scope guidance records the observed additional acceptance without asserting arbitrary cross-workspace access. The successful response contract is unchanged.
