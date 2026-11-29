---
plane: PowerBI
spotultra_id: "284"
operation_id: Reports_GetExportToFileStatus
capability: reports/report-export/get-export-status
method: GET
path: /v1.0/myorg/reports/{reportId}/exports/{exportId}
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 284 — Reports_GetExportToFileStatus

## Operation

GET `/v1.0/myorg/reports/{reportId}/exports/{exportId}` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation checks the current status of an export-to-file job for a report in the caller's own My workspace. It does not start an export and does not return the rendered file itself — it reports where a previously started job stands, identified by the `exportId` returned when the job was started. Once the job's `status` reaches `Succeeded`, the documentation directs the caller to a separate operation to retrieve the actual file.

## What it returns or changes

This is a read-only operation; it changes no tenant state. It returns an `Export` object describing the job: `id` (the export job ID), `createdDateTime`, `lastActionDateTime`, `reportId`, `reportName`, `status` (`Undefined`, `NotStarted`, `Running`, `Succeeded`, or `Failed`), `percentComplete` (0-100), `resourceLocation` (the retrieval path for the finished file), `resourceFileExtension` (e.g. `.pptx`), and `expirationTime` (when the retrieval URL expires). The response is `200 OK` or `202 Accepted`, both carrying this same `Export` object; a `202` means the job is still running. An export started with PowerBI 280 is followed through this operation with the `id` PowerBI 280 returned.

## Who can call it and at what scope

The check is scoped to a single export job for a single report in the caller's own My workspace; it does not accept a workspace or group identifier. The required delegated scope is `Report.ReadWrite.All` or `Report.Read.All`. The documentation for this My-workspace variant does not state that it can be called by a service principal profile.

## Limitations

None stated beyond the required scope and the report/export-job scoping described above.
