---
plane: PowerBI
spotultra_id: "285"
operation_id: Reports_GetFileOfExportToFile
capability: reports/report-export/get-export-file
method: GET
path: /v1.0/myorg/reports/{reportId}/exports/{exportId}/file
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 285 — Reports_GetFileOfExportToFile

## Operation

GET `/v1.0/myorg/reports/{reportId}/exports/{exportId}/file` — PowerBI plane, `api.powerbi.com`.

## What it does

Downloads the output file of a completed export by report ID and export ID. The request does not take a workspace ID. Although the published route description refers to My Workspace, independent live verification also accepted a resource whose ownership was verified in an accessible named workspace. This observed support depends on the caller having the necessary access; it does not establish access to arbitrary workspaces.

## What it returns or changes

This is a read-only operation; it changes no tenant state. The response is `200 OK` with the exported file itself in the body, using one of the media types `application/*`, `image/*`, `text/csv`, `text/xml`, or `multipart/related` depending on the format the export job produced.

## Who can call it and at what scope

Targets the resource identified in the request. The observed individual route accepted an accessible named-workspace resource as well as its documented personal-workspace use. Requires the delegated permissions documented for this operation: `Report.Read.All or Report.ReadWrite.All`. Use PowerBI 213 to address the resource within an explicit named workspace. No broader access entitlement follows from omitting the workspace ID.

## Limitations

None stated on this operation's own documentation page beyond the required scope and the report/export-job scoping described above.
