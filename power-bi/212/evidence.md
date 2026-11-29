---
plane: PowerBI
spotultra_id: "212"
operation_id: Reports_GetExportToFileStatusInGroup
capability: reports/report-export/get-export-status
method: GET
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}/exports/{exportId}
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 212 — Reports_GetExportToFileStatusInGroup

## Spec source

`tools/sources/authoring/reports/actions/report-export.json` — the operation located by `"x-spotultra-spotultra-id": "212"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/reports/actions/report-export.json` (spec record)

Returns the current status of the Export to File In Group job for the specified report from the specified workspace. (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}/exports/{exportId}"]["get"].summary`)
When the export job status is 'Succeeded', use the GetFileOfExportToFile API to retrieve the file. (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}/exports/{exportId}"]["get"].description`)
Permissions: this API call can be called by a service principal profile. (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}/exports/{exportId}"]["get"].description`)
Required Scope: Report.ReadWrite.All or Report.Read.All. (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}/exports/{exportId}"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/reports/get-export-to-file-status-in-group

Interface: `GET https://api.powerbi.com/v1.0/myorg/groups/{groupId}/reports/{reportId}/exports/{exportId}`.
Responses: `200 OK` or `202 Accepted`, both returning an `Export` object.
Sample response fields: `id`, `createdDateTime`, `lastActionDateTime`, `reportId`, `reportName`, `status` (an `ExportState` string), `percentComplete` (an int32 from 0 to 100), `resourceLocation` (the retrieval path for the file), `resourceFileExtension` (a string), `expirationTime`.
The `status` field is the `ExportState` enum: `Undefined`, `NotStarted`, `Running`, `Succeeded`, `Failed`.
The operation is not marked deprecated in either the spec or this documentation page.

## Service behaviour

A job whose `status` is `Failed` also carries an `error` object beside the other fields, with
`code` (a short service error code such as `PaginatedReportInvalidDatasources`), `message` and
`details`. The spec's `Export` definition does not declare it. The contract declares `error.code`
and `error.message` as optional members of both the 200 and the 202 response, so a caller can
read why an export failed; `details` is not declared.

The `202` answer carries the same `Export` object as the `200` answer. The contract reads a `202`
as the job still running and reads this operation again with the same identifiers; the outcome is
read from `status`. On 2026-11-27 (UTC), in a development tenant, this operation
answered `202` with `status` `Running` and `percentComplete` `83`, and later `200` with `status`
`Succeeded`. PowerBI 207 is followed through this operation.
