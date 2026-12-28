---
plane: PowerBI
spotultra_id: "280"
operation_id: Reports_ExportToFile
capability: reports/report-export/export-to-file
method: POST
path: /v1.0/myorg/reports/{reportId}/ExportTo
host: api.powerbi.com
is_write: true
document: what-it-does
note: PNG is only for interactive reports; IMAGE, XLSX, DOCX, CSV, XML, MHTML and ACCESSIBLEPDF only for paginated ones. For a PNG of a paginated report send IMAGE with OutputFormat PNG in formatSettings.
---

# PowerBI 280 — Reports_ExportToFile

## Operation

POST `/v1.0/myorg/reports/{reportId}/ExportTo` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation starts an asynchronous job that renders the accessible report identified by report ID into a requested file format, rather than returning the report's own .pbix/.rdl definition file. The caller specifies a required `format` — PPTX, PDF, PNG, IMAGE, XLSX, DOCX, CSV, XML, MHTML, or ACCESSIBLEPDF — and the call returns immediately with a job description rather than the file itself. PNG is documented as valid only for Power BI reports; IMAGE, XLSX, DOCX, CSV, XML, MHTML, and ACCESSIBLEPDF are documented as valid only for paginated reports.

The request body can also carry a `powerBIReportConfiguration` (page selection, bookmarks, report-level filters, a dataset to bind to, row-level-security identities, and export settings such as whether to include hidden pages) or a `paginatedReportConfiguration` (format-specific device information settings, report parameters, locale, and identities for row-level security). Once started, the job is followed by PowerBI 284 (`Reports_GetExportToFileStatus`), with the answer's `id` as its `exportId` and the same `reportId`; once that reports `Succeeded`, PowerBI 285 (`Reports_GetFileOfExportToFile`) returns the file with the same two identifiers.

For a paginated report, each entry of `parameterValues` gives one value: repeat the `name` for each value of a parameter that takes several, and write a date as `YYYY-MM-DD`. The names, defaults and allowed values are in the report's RDL (fabric/678). Without `parameterValues` the report uses its parameters' defaults. `formatSettings` holds texts keyed by the format's device information settings, such as `StartPage` and `EndPage`, `PageWidth` and `PageHeight` (`8.5in`), and `OutputFormat` for `IMAGE`. `locale` is a culture such as `de-DE`, and has an effect only where the report's `Language` follows the user.

An identity's `identityBlob.value` can carry the signed-in user's Azure SQL access token, which the consumer fills in when the request is sent; for a paginated report whose data source has single sign-on on, that identity, with the user's sign-in name as `username`, is what makes the export run as the user; for a Power BI report the identity leaves `username` out.


## What it returns or changes

This is a write operation: it creates a new export job in the tenant. The response is `202 Accepted` with an `Export` object describing that job — its `id`, `createdDateTime`, `lastActionDateTime`, `reportId`, `reportName`, `status` (`Undefined`, `NotStarted`, `Running`, `Succeeded`, or `Failed`), `percentComplete`, `resourceLocation`, `resourceFileExtension`, and `expirationTime`. It does not itself return the rendered file.

## Who can call it and at what scope

The job is scoped to the report identified in the request; the producer does not take a workspace ID. Although the source describes My Workspace, an independent actual producer request created a successful PDF export for a report whose named-workspace ownership was verified separately, and the exact returned file handoff was retrieved. Caller permissions and export prerequisites still apply; this does not establish arbitrary workspace access or every export format. Use PowerBI 207 when the request should name the workspace explicitly. The required delegated scopes are all of: `Report.ReadWrite.All` or `Report.Read.All`, and `Dataset.ReadWrite.All` or `Dataset.Read.All`. The documentation for this My-workspace variant does not state that it can be called by a service principal profile.

## Limitations

Format support differs by report type: PNG only for Power BI reports; IMAGE, XLSX, DOCX, CSV, XML, MHTML, and ACCESSIBLEPDF only for paginated reports. Additional considerations and limitations are documented separately for exporting Power BI reports to file and for exporting paginated reports to file, but are not enumerated on this operation's own page.
