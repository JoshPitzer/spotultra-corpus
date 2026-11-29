---
plane: PowerBI
spotultra_id: "213"
operation_id: Reports_GetFileOfExportToFileInGroup
capability: reports/report-export/get-export-file
method: GET
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}/exports/{exportId}/file
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 213 — Reports_GetFileOfExportToFileInGroup

## Operation

GET `/v1.0/myorg/groups/{groupId}/reports/{reportId}/exports/{exportId}/file` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation retrieves the rendered file produced by an export-to-file job for a report in a specific named workspace, identified by the `exportId` of that job. It does not start an export and does not report the job's status — it is the download step of the asynchronous export flow, used after the job has finished rendering the report into whatever format was requested (for example PDF, PPTX, or an image).

## What it returns or changes

This is a read-only operation; it changes no tenant state. The response is `200 OK` with the exported file itself in the body, using one of the media types `application/*`, `image/*`, `text/csv`, `text/xml`, or `multipart/related` depending on the format the export job produced.

## Who can call it and at what scope

The download is scoped to a single export job for a single report inside the workspace identified by `groupId`; it does not act on My workspace or on any other workspace. The required delegated scope is `Report.ReadWrite.All` or `Report.Read.All`. The documentation states this call can also be made by a service principal profile.

## Limitations

None stated on this operation's own documentation page beyond the required scope and the workspace/report/export-job scoping described above.
