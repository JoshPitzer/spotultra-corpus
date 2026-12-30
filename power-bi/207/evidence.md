---
plane: PowerBI
spotultra_id: "207"
operation_id: Reports_ExportToFileInGroup
capability: reports/report-export/export-to-file
method: POST
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}/ExportTo
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 207 — Reports_ExportToFileInGroup

## Spec source

`tools/sources/authoring/reports/actions/report-export.json` — the operation located by `"x-spotultra-spotultra-id": "207"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/reports/actions/report-export.json` (spec record)

Permissions: this API call can be called by a service principal profile. (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}/ExportTo"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/reports/export-to-file-in-group

Exports the specified report from the specified workspace to the requested file format. The API is asynchronous.
When the API is called, it triggers an export job. After triggering an export job, use the GetExportToFileStatus API to track the job status.
Required Scope: all of the following — Report.ReadWrite.All or Report.Read.All, and Dataset.ReadWrite.All or Dataset.Read.All.
Limitations: see the considerations and limitations for exporting a Power BI report to file and exporting a paginated report to file.
Interface: `POST https://api.powerbi.com/v1.0/myorg/groups/{groupId}/reports/{reportId}/ExportTo`. Request body is `ExportReportRequest`: a required `format` (`FileFormat` enum — PPTX, PDF, PNG, IMAGE, XLSX, DOCX, CSV, XML, MHTML, ACCESSIBLEPDF), an optional `powerBIReportConfiguration`, and an optional `paginatedReportConfiguration`. PNG is documented as supported only for Power BI reports; IMAGE, XLSX, DOCX, CSV, XML, MHTML, and ACCESSIBLEPDF are documented as supported only for paginated reports.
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

## Service behaviour

The contract follows the accepted export through PowerBI 212, taking `exportId` from the `id` of
the `202` answer and `groupId` and `reportId` from this request, and reads `status`: `NotStarted`
and `Running` are pending, `Succeeded` is success and `Failed` is failure, as PowerBI 212's spec
record and `ExportState` value list give them; `Undefined` decides nothing. On success it names
PowerBI 213 with the same three identifiers, which the spec record of PowerBI 212 names as the
operation that retrieves the file. On 2026-11-27 (UTC), in a development tenant, a PDF export of a
report answered `202` with an `id`, `status` `NotStarted` and `percentComplete` `0`; PowerBI 212
with that `id` answered `202` with `status` `Running` and later `200` with `status` `Succeeded`,
`percentComplete` `100`, a `resourceLocation` ending in `/file` and `resourceFileExtension` `.pdf`.

## Paginated report settings

Seen on 2026-12-28 (UTC), in a development tenant, on paginated reports with a text parameter that
takes several values and two date parameters. When `parameterValues` is left out, the report uses
its parameters' own defaults. With the name repeated for two of the values, the export held the rows
of both and no others. A date as `YYYY-MM-DD` was taken; `30.11.2026` was refused as not valid for
its type. With `locale` `de-DE`, dates and month names came out in German where the report's `Language`
was `=User!Language`; a report with a fixed `Language` came out the same with and without it.
An unknown name, and a value outside the allowed ones, failed with a message that says so. `PNG` was
refused with 400 `InvalidRequest`.
The keys of `formatSettings` are those of
[Microsoft's page on the export](https://learn.microsoft.com/power-bi/developer/embedded/export-paginated-report).

Microsoft's [page on the
export](https://learn.microsoft.com/power-bi/developer/embedded/export-paginated-report) lists PNG
among the `OutputFormat` values of `IMAGE`. In the tests the tenant's settings blocked `IMAGE`, so
no image was rendered.
