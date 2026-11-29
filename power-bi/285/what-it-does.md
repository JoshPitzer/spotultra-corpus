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

This operation retrieves the rendered file produced by an export-to-file job for a report in the caller's own My workspace, identified by the `exportId` of that job. It does not start an export and does not report the job's status — it is the download step of the asynchronous export flow, used after the job has finished rendering the report into whatever format was requested (for example PDF, PPTX, or an image).

## What it returns or changes

This is a read-only operation; it changes no tenant state. The response is `200 OK` with the exported file itself in the body, using one of the media types `application/*`, `image/*`, `text/csv`, `text/xml`, or `multipart/related` depending on the format the export job produced.

## Who can call it and at what scope

The download is scoped to a single export job for a single report in the caller's own My workspace; it does not accept a workspace or group identifier. The required delegated scope is `Report.ReadWrite.All` or `Report.Read.All`. The documentation for this My-workspace variant does not state that it can be called by a service principal profile.

## Limitations

None stated on this operation's own documentation page beyond the required scope and the report/export-job scoping described above.
