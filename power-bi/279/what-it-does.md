---
plane: PowerBI
spotultra_id: "279"
operation_id: Reports_ExportReport
capability: reports/report-export/export
method: GET
path: /v1.0/myorg/reports/{reportId}/Export
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 279 — Reports_ExportReport

## Operation

GET `/v1.0/myorg/reports/{reportId}/Export` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation exports a report that lives in the caller's own My workspace directly to a Power BI .pbix file or, for a paginated report, an .rdl file. The call is a single synchronous request: the report's own definition file comes back in the response body. For .pbix reports, large files are staged to a temporary blob and the retrieval URL is embedded inside the downloaded .pbix file itself.

The spec for this operation defines only the `reportId` path parameter — it does not carry a `downloadType` query parameter, so the choice between bundling the semantic model into the file versus keeping it live-connected is not exposed on this My-workspace variant the way it is on the group-scoped export operation. The documented `preferClientRouting=true` workaround for .pbix timeout issues still applies.

## What it returns or changes

This is a read-style operation: it produces a copy of the report's own file (.pbix or .rdl) and changes no tenant state. The response is `200 OK` with the file itself in the body, using media type `application/zip` or `application/octet-stream`.

## Who can call it and at what scope

The export is scoped to a single report in the caller's own My workspace; it does not accept a workspace or group identifier. The required delegated scope is `Report.ReadWrite.All`, or both `Report.Read.All` and `Dataset.Read.All`. The documentation for this My-workspace variant does not state that it can be called by a service principal profile.

## Limitations

For .pbix reports, export of a report with a Power BI service live connection is not supported after that report has been rebound (Rebind Report). The Try-it feature is not supported for this API.
