---
plane: PowerBI
spotultra_id: "284"
operation_id: Reports_GetExportToFileStatus
capability: reports/report-export/get-export-status
method: GET
path: /v1.0/myorg/reports/{reportId}/exports/{exportId}
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 284 — Reports_GetExportToFileStatus

## Spec source

`tools/sources/authoring/reports/actions/report-export.json` — the operation located by `"x-spotultra-spotultra-id": "284"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/reports/actions/report-export.json` (spec record)

Returns the current status of the Export to File job for the specified report from **My workspace**. (`paths["/v1.0/myorg/reports/{reportId}/exports/{exportId}"]["get"].summary`)
When the export job status is 'Succeeded', use the GetFileOfExportToFile API to retrieve the file. (`paths["/v1.0/myorg/reports/{reportId}/exports/{exportId}"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/reports/get-export-to-file-status

Required Scope: Report.ReadWrite.All or Report.Read.All. Unlike the group-scoped variant of this operation, this page states no permissions section allowing service principal profile calls.
Interface: `GET https://api.powerbi.com/v1.0/myorg/reports/{reportId}/exports/{exportId}`.
Responses: `200 OK` or `202 Accepted`, both returning an `Export` object.
Sample response fields: `id`, `createdDateTime`, `lastActionDateTime`, `reportId`, `reportName`, `status` (an `ExportState` string), `percentComplete` (integer from 0 to 100), `resourceLocation` (the retrieval path for the file), `resourceFileExtension` (string), `expirationTime`.
The `status` field is the `ExportState` enum: `Undefined`, `NotStarted`, `Running`, `Succeeded`, `Failed`.
The operation is not marked deprecated in either the spec or this documentation page.

## Service behaviour

A job whose `status` is `Failed` also carries an `error` object beside the other fields, with
`code` (a short service error code such as `PaginatedReportInvalidDatasources`), `message` and
`details`. The spec's `Export` definition does not declare it. The contract declares `error.code`
and `error.message` as optional members of both the 200 and the 202 response, so a caller can
read why an export failed; `details` is not declared.

## Observed route scope

Independent live verification compared this individual route with named-workspace inventory and its group-scoped read for the same resource. The individual request succeeded for the verified named-workspace resource. The source summary describes My Workspace; the scope guidance records the observed additional acceptance without asserting arbitrary cross-workspace access. The successful response contract is unchanged.
