---
plane: PowerBI
spotultra_id: "280"
operation_id: Reports_ExportToFile
capability: reports/report-export/export-to-file
method: POST
path: /v1.0/myorg/reports/{reportId}/ExportTo
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 280 — Reports_ExportToFile

## Spec source

`tools/sources/authoring/reports/actions/report-export.json` — the operation located by `"x-spotultra-spotultra-id": "280"` on the PowerBI plane.

## Documentation sources

### https://learn.microsoft.com/en-us/rest/api/power-bi/reports/export-to-file

Exports the specified report from **My workspace** to the requested file format. The API is asynchronous.
When the API is called, it triggers an export job. After triggering an export job, use the GetExportToFileStatus API to track the job status.
Required Scope: all of the following — Report.ReadWrite.All or Report.Read.All, and Dataset.ReadWrite.All or Dataset.Read.All.
Limitations: see the considerations and limitations for exporting a Power BI report to file and exporting a paginated report to file. Unlike the group-scoped variant of this operation, this page states no permissions section allowing service principal profile calls.
Interface: `POST https://api.powerbi.com/v1.0/myorg/reports/{reportId}/ExportTo`. Request body is `ExportReportRequest`: a required `format` (`FileFormat` enum — PPTX, PDF, PNG, IMAGE, XLSX, DOCX, CSV, XML, MHTML, ACCESSIBLEPDF), an optional `powerBIReportConfiguration`, and an optional `paginatedReportConfiguration`. PNG is documented as supported only for Power BI reports; IMAGE, XLSX, DOCX, CSV, XML, MHTML, and ACCESSIBLEPDF are documented as supported only for paginated reports.
Response: `202 Accepted` with an `Export` object describing the job (`id`, `createdDateTime`, `lastActionDateTime`, `reportId`, `reportName`, `status`, `percentComplete`, `resourceLocation`, `resourceFileExtension`, `expirationTime`).
The operation is not marked deprecated in either the spec or this documentation page.

## SQL token fill

The contract marks `identityBlob.value` in both identity lists as credential material, which the
spec copy does not, and declares that it takes the signed-in user's Azure SQL access token, filled
in by the consumer when the request is sent; the client never supplies a value there. In
`powerBIReportConfiguration.identities` the identity must leave `username` out; in
`paginatedReportConfiguration.identities` it must give `username`.

For a paginated report whose data source has single sign-on on, an export whose identity carries
the user's Azure SQL token and the user's sign-in name as `username` runs as that user, on a Fabric warehouse, a lakehouse SQL analytics endpoint, a mirrored database's SQL endpoint, a SQL database in Fabric and an Eventhouse (through its SQL endpoint); without a
token the service refuses the export at start with 400 `InvalidRequest`, saying single sign-on
requires an access token; with a token but no `username` it refuses the export at start with
400, saying the effective identity requires a username. For a Power BI report, an identity whose blob is a SQL token renders the
data only when `username` is left out (with it the service answers 400); on an Eventhouse it
renders only through the Kusto connector. A Power BI report export can report `Succeeded` while
its pages show a data error.

## Observed individual write scope

An independent registered SpotUltra producer POST created a new PDF export for a separately cloned report in a named test workspace. The group get established the report identity and synthetic model binding. The producer reached Succeeded and returned an explicit file-result handoff; the exact returned status and file reads succeeded, with a locally validated PDF signature and matching tool-exposed digest. The observed final HTTP status was 200; the initial producer status and headers were not separately exposed. The source description refers to My Workspace; scope guidance records this observed additional acceptance with caller-access and fixture limits.

## Paginated report settings

On 2026-12-28 (UTC), in a development tenant, a paginated report with parameters was exported to PDF
with `formatSettings` for one page and a `locale`, and without parameter values: the export
succeeded. When `parameterValues` is left out, the report uses its parameters' own defaults. How
values and dates are given was tested on PowerBI 207, which takes the same request.

Microsoft's [page on the
export](https://learn.microsoft.com/power-bi/developer/embedded/export-paginated-report) lists PNG
among the `OutputFormat` values of `IMAGE`. In the tests the tenant's settings blocked `IMAGE`, so
no image was rendered.
