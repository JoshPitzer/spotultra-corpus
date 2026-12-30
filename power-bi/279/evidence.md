---
plane: PowerBI
spotultra_id: "279"
operation_id: Reports_ExportReport
capability: reports/report-export/export
method: GET
path: /v1.0/myorg/reports/{reportId}/Export
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 279 — Reports_ExportReport

## Spec source

`tools/sources/authoring/reports/actions/report-export.json` — the operation located by `"x-spotultra-spotultra-id": "279"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/reports/actions/report-export.json` (spec record)

Exports the specified report from **My workspace** to a Power BI .pbix or .rdl file. (`paths["/v1.0/myorg/reports/{reportId}/Export"]["get"].summary`)
Large files are downloaded to a temporary blob; their URL is returned in the response and stored in the locally downloaded Power BI .pbix file. (`paths["/v1.0/myorg/reports/{reportId}/Export"]["get"].description`)
Required Scope: Report.ReadWrite.All or both Report.Read.All and Dataset.Read.All. (`paths["/v1.0/myorg/reports/{reportId}/Export"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/reports/export-report

For .pbix reports, the `preferClientRouting` URL query parameter can be set to `true` as a workaround for timeout issues.
Limitations: for .pbix reports, export of a report with a Power BI service live connection isn't supported after calling Rebind Report.
Interface: `GET https://api.powerbi.com/v1.0/myorg/reports/{reportId}/Export`. Unlike the group-scoped variant of this operation, no `downloadType` query parameter is documented on this page, and the page states no permissions section allowing service principal profile calls.
Response: `200 OK`, media types `application/zip` and `application/octet-stream`, body is the exported file itself.
The operation is not marked deprecated in either the spec or this documentation page.

## File name

Microsoft documents `application/zip` and `application/octet-stream` for this operation and does
not say which kind of report gets which, so the media type is not relied on. The contract names
the file by how it begins: `report.rdl` or `report.pbix`.

A paginated report is RDL, an XML text, and begins with `<`. So did every paginated report
downloaded with PowerBI 206 in tests of 2026-12-27 and 2026-12-28 (UTC), in a development tenant.
This operation was not called.

An interactive report is a .pbix file, a ZIP package, and begins with `PK`. So did the one interactive
report downloaded with PowerBI 206 in a test of 2026-12-28 (UTC), in a development tenant.
