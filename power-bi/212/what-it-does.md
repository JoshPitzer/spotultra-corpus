---
plane: PowerBI
spotultra_id: "212"
operation_id: Reports_GetExportToFileStatusInGroup
capability: reports/report-export/get-export-status
method: GET
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}/exports/{exportId}
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 212 — Reports_GetExportToFileStatusInGroup

## Operation

GET `/v1.0/myorg/groups/{groupId}/reports/{reportId}/exports/{exportId}` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation checks the current status of an export-to-file job for a report in a specific named workspace. It does not start an export and does not return the rendered file itself — it reports where a previously started job stands, identified by the `exportId` returned when the job was started. Once the job's `status` reaches `Succeeded`, the documentation directs the caller to a separate operation to retrieve the actual file.

## What it returns or changes

This is a read-only operation; it changes no tenant state. It returns an `Export` object describing the job: `id` (the export job ID), `createdDateTime`, `lastActionDateTime`, `reportId`, `reportName`, `status` (`Undefined`, `NotStarted`, `Running`, `Succeeded`, or `Failed`), `percentComplete` (0-100), `resourceLocation` (the retrieval path for the finished file), `resourceFileExtension` (e.g. `.pptx`), and `expirationTime` (when the retrieval URL expires). The response is `200 OK` or `202 Accepted`, both carrying this same `Export` object; a `202` means the job is still running. An export started with PowerBI 207 is followed through this operation with the `id` PowerBI 207 returned; once `status` is `Succeeded`, PowerBI 213 (`Reports_GetFileOfExportToFileInGroup`) returns the file with the same `groupId`, `reportId` and `exportId`.

## Who can call it and at what scope

The check is scoped to a single export job for a single report inside the workspace identified by `groupId`; it does not act on My workspace or on any other workspace. The required delegated scope is `Report.ReadWrite.All` or `Report.Read.All`. The documentation states this call can also be made by a service principal profile.

## Limitations

None stated beyond the required scope and the workspace/report/export-job scoping described above.
