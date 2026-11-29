---
plane: PowerBI
spotultra_id: "206"
operation_id: Reports_ExportReportInGroup
capability: reports/report-export/export
method: GET
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}/Export
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 206 — Reports_ExportReportInGroup

## Operation

GET `/v1.0/myorg/groups/{groupId}/reports/{reportId}/Export` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation exports a report that lives in a specific named workspace (a "group") directly to a Power BI .pbix file or, for paginated reports, an .rdl file. The call is a single synchronous request: the report's own definition file comes back in the response body, rather than a rendered image or document. For .pbix reports, large files are staged to a temporary blob and the retrieval URL is embedded inside the downloaded .pbix file itself.

An optional `downloadType` query parameter controls how the report's semantic model is handled in the exported .pbix: `IncludeModel` bundles the model into the file, while `LiveConnect` keeps the exported report connected live to the model instead of embedding it. A `preferClientRouting` query parameter can also be set to `true` as a documented workaround for timeout issues on .pbix exports.

## What it returns or changes

This is a read-style operation: it produces a copy of the report's own file (.pbix or .rdl) and changes no tenant state. The response is `200 OK` with the file itself in the body, using media type `application/zip` or `application/octet-stream`.

## Who can call it and at what scope

The export is scoped to a single report inside the workspace identified by `groupId`; it does not act on My workspace or on any other workspace. The required delegated scope is `Report.ReadWrite.All`, or both `Report.Read.All` and `Dataset.Read.All`. The documentation states this call can also be made by a service principal profile.

## Limitations

For .pbix reports, exporting is subject to the same limitations as downloading a report's .pbix file from the Power BI service. After a report has been rebound (Rebind Report), exporting that report is not supported if it uses a Power BI service live connection. The Try-it feature is not supported for this API.
