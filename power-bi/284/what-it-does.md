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

Reads the state of an export job by report ID and export ID. The request does not take a workspace ID. Although the published route description refers to My Workspace, independent live verification also accepted a resource whose ownership was verified in an accessible named workspace. This observed support depends on the caller having the necessary access; it does not establish access to arbitrary workspaces.

## What it returns or changes

This is a read-only operation; it changes no tenant state. It returns an `Export` object describing the job: `id` (the export job ID), `createdDateTime`, `lastActionDateTime`, `reportId`, `reportName`, `status` (`Undefined`, `NotStarted`, `Running`, `Succeeded`, or `Failed`), `percentComplete` (0-100), `resourceLocation` (the retrieval path for the finished file), `resourceFileExtension` (e.g. `.pptx`), and `expirationTime` (when the retrieval URL expires). The response is `200 OK` or `202 Accepted`, both carrying this same `Export` object; a `202` means the job is still running. An export started with PowerBI 280 is followed through this operation with the `id` PowerBI 280 returned.

## Who can call it and at what scope

Targets the resource identified in the request. The observed individual route accepted an accessible named-workspace resource as well as its documented personal-workspace use. Requires the delegated permissions documented for this operation: `Report.Read.All or Report.ReadWrite.All`. Use PowerBI 212 to address the resource within an explicit named workspace. No broader access entitlement follows from omitting the workspace ID.

## Limitations

None stated beyond the required scope and the report/export-job scoping described above.
