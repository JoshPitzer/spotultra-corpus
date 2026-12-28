# Item definition 41: paginated-report

## Source

- [Paginated Report definition](https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/paginatedreport-definition): the format, the parts, which of them is required, and the rule for the RDL file's name.
- [Create an embedded data source for paginated reports](https://learn.microsoft.com/power-bi/paginated-reports/paginated-reports-embedded-data-source): that shared data sources and shared datasets are not supported.
- [Supported data sources for Power BI paginated reports](https://learn.microsoft.com/power-bi/paginated-reports/paginated-reports-data-sources): the data sources, and which of them need credentials set after the report is published, and that a Power BI semantic model is one of them.
- [Create data connection strings](https://learn.microsoft.com/sql/reporting-services/report-data/data-connections-data-sources-and-connection-strings-report-builder-and-ssrs?view=sql-server-ver17), the table of examples: the connection string to a semantic model.
- [Semantic model connectivity with the XMLA endpoint](https://learn.microsoft.com/fabric/enterprise/powerbi/service-premium-connect-tools): the address of a workspace, and that it exists for workspaces on a capacity.
- [Enter data directly into a paginated report](https://learn.microsoft.com/power-bi/paginated-reports/paginated-reports-enter-data): the name `ENTERDATA`, and that its query is that of an XML data source.
- [XML query syntax](https://learn.microsoft.com/sql/reporting-services/report-data/xml-query-syntax-for-xml-report-data-ssrs?view=sql-server-ver17) and [element path syntax](https://learn.microsoft.com/sql/reporting-services/report-data/element-path-syntax-for-xml-report-data-ssrs?view=sql-server-ver17): the query for data held in the report, its types, and the empty connection string.

## Service behaviour

Tested with creates and updates of paginated reports that differed in the RDL, the file name or the parts, all sent without `definition.format`. Stored definitions were read back, and reports were rendered with the Power BI export (`power-bi/207`). A refused RDL got `UnknownError` on create and, except where another code is given, `PaginatedReportAuthoringError` on update. Neither names the cause, so the cause is the one change made.

### Where the service differs from Microsoft's pages, or says more

Keep these as they are when the source is read again. Change one only on a new test.

| Entry | Result |
| --- | --- |
| `report_name` is the current name | Not in the source. After a rename, `getDefinition` returned the RDL under the new name. An update with the old name was refused with `MissingDefinitionParts`, and one with the new name succeeded |
| `report_name`, case included | A file name that differed only in case was refused with `MissingDefinitionParts`, on create and on update |
| A shared data source or dataset is refused | The source says only that they are not supported. An RDL with a shared data source reference, and one with a shared dataset reference, were refused on create and on update |
| `DataProvider` is `SQLAZURE` for a Fabric warehouse or SQL analytics endpoint | Not in the source. With `SQLAZURE` and the SQL address of a warehouse or of a lakehouse's SQL analytics endpoint, create and update succeeded. The same RDL with `SQL` was refused for both, on create and on update. For the warehouse, a made-up provider was refused on create and on update, and `SQLAZUREDW` on update. On an update, `SQL` with the server `localhost` and another database was accepted, so `SQL` is not refused everywhere |
| No data until someone signs in | The source says this of Azure SQL Database. The create succeeds without a warning. The report on the warehouse then failed to render, because its data source could not be contacted and its credentials had to be managed, and an export that carried the caller's own SQL token failed the same way. After the sign-in was set in the report's settings in the portal, the report showed the warehouse's rows there and in an export. The report on the SQL analytics endpoint failed with the same message before a sign-in. On 2026-12-27 and 2026-12-28 (UTC) `power-bi/211` gave the `gatewayId` and `datasourceId` of the sources, and the sign-in was set through `power-bi/127` instead, with the caller's own identity, on the data sources of two warehouses and a SQL analytics endpoint. Seven reports on them then exported the right rows. The sign-in belongs to the data source: a report made later on the same endpoint showed its rows at once |
| A semantic model through `OLEDB-MD` | Microsoft's pages give the address and not the provider. On 2026-12-27 and 2026-12-28 (UTC) create and update succeeded, and reports rendered the model's rows without a sign-in, with `IntegratedSecurity` `true`, a DAX query, and as `DataField` `[name]` for a column the query names and `Table[column]` for one of the model. Microsoft's page says that the workspace name must be URI encoded. For a workspace whose name holds spaces and brackets, the name as it is and the name URI encoded gave the same rows. A near miss is accepted too and fails only when the report runs: `PBIDATASET` without the identity settings, and `SQL` with the model's address |
| A name in use is refused on create | Not in the source. On 2026-12-28 (UTC) a second report with the name of an existing one was refused twice with `UnknownError`, which does not name the cause |
| An update sets the data sources to those in the RDL | Not in the source. On 2026-12-28 (UTC), on two reports whose data source had been changed with `power-bi/205`, the stored RDL still held the old one. After an update with that RDL, `power-bi/211` showed the old data source again |
| No slash in the name | Not in the source. On 2026-12-28 (UTC) a name with a slash was refused twice on create with `MissingDefinitionParts`, although the part was sent under that name |
| A `CultureInfo` passed to `ToString` is refused | Not in the source. On 2026-12-28 (UTC), of reports that differed only in the title's expression, the one that passed a `CultureInfo` to `ToString` was refused, once on create and twice on update. One that used a `CultureInfo` elsewhere in the expression was accepted, and one with `Format` was accepted and printed the month |
| `TextAlign` is in a `Paragraph`'s `Style` | Not in the source. An RDL with `TextAlign` directly in the `Paragraph` was refused, on create and on update. The same RDL with it in the `Style` was accepted |

### Confirmed as the source states it

| Entry | Result |
| --- | --- |
| The `.rdl` part alone is enough | A create with only it succeeded. Fabric stored the RDL byte for byte and added `.platform` |
| `report_name` equals `displayName` | Another file name was refused with `MissingDefinitionParts`, on create and on update. A name with spaces was accepted |
| Embedded data | Reports with entered data (`ENTERDATA`, an empty connect string and the query as in the note) rendered their rows without a sign-in |
| An update replaces the RDL | The new RDL was stored whole, and a static report updated to one with entered data rendered its rows. Refused updates left the stored RDL as it was |

### Also seen, not in the entry

- RDL schemas 2005/01, 2008/01, 2010/01 and 2016/01 were accepted on create, and a report in each of the three older ones rendered its text. A schema version that does not exist was refused on create and on update. On an update, an RDL with no namespace and one with an element outside the schema were refused, and text that is not XML was refused with `PaginatedReportInvalidRdlDefinition`.
- On an update, a second `.rdl` part under another name was accepted and dropped.
- The parts that `getDefinition` returns, `.platform` included, were accepted back in an update. A `.platform` part with another display name and a description changed neither on an update without `updateMetadata`. On create, the description in it was used.
- A Power BI semantic model also rendered through the provider `PBIDATASET` with a full connection string, which needs an application ID and the model's ID.
- On 2026-12-28 (UTC), with `updateMetadata` `true`, the name and description of a `.platform` part were applied, and the RDL file had to carry the new name.

### Not tested

- A semantic model in a workspace without a capacity, for which Microsoft gives no such address. It needs such a workspace.
- What a viewer other than the one who set the sign-in sees. It needs a second user. The note warns by what the card of `power-bi/127` says the setting does, which is to use the calling owner's access token. For the sign-in in the report's settings it rests on Microsoft's page on the supported data sources: OAuth2 stores the token for later access, and single sign-on uses each viewer's own identity. The same card's use case and evidence describe the identity as that of whoever runs the report.

## Decisions

- `.platform` is left out. The source marks it as optional, and no create or update needed it.
- The RDL file is listed and not described: the client designs the report. The note holds the rules whose breach is refused with an error that does not name them, and the sign-in, without which a client would report a report as finished that shows no data. It also gives the form of the two sources that Microsoft's pages do not show in RDL, a semantic model and data held in the report.
- No RDL schema version is stated, since the common ones are accepted.
- That `definition.format` is left out is stated by the operations (`service_refusals` and `what-it-does.md`), not here. No request with a format was sent in these tests: the `evidence.md` cards of `fabric/677` and `fabric/679` record that Fabric refused `PaginatedReportDefinition` with `InvalidDefinitionFormat`.
- That an update replaces the RDL is stated by `fabric/679`, and changes nothing a client sends.
- What a semantic model needs is in the entry because agents that had to write such a source did not find the provider in Microsoft's pages. `OLEDB-MD` is given rather than `PBIDATASET` because it needs no ID, although it needs a workspace on a capacity.
