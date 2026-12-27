# Item definition 41: paginated-report

## Source

- [Paginated Report definition](https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/paginatedreport-definition): the format, the parts, which of them is required, and the rule for the RDL file's name.
- [Create an embedded data source for paginated reports](https://learn.microsoft.com/power-bi/paginated-reports/paginated-reports-embedded-data-source): that shared data sources and shared datasets are not supported.
- [Supported data sources for Power BI paginated reports](https://learn.microsoft.com/power-bi/paginated-reports/paginated-reports-data-sources): the data sources, and which of them need credentials set after the report is published, and that a Power BI semantic model is one of them.
- [Create data connection strings](https://learn.microsoft.com/sql/reporting-services/report-data/data-connections-data-sources-and-connection-strings-report-builder-and-ssrs?view=sql-server-ver17), the table of examples: the connection string to a semantic model.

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
| No data until someone signs in | The source says this of Azure SQL Database. The create succeeds without a warning. The report on the warehouse then failed to render, because its data source could not be contacted and its credentials had to be managed, and an export that carried the caller's own SQL token failed the same way. After the sign-in was set in the report's settings in the portal, the report showed the warehouse's rows there and in an export. The report on the SQL analytics endpoint failed with the same message before a sign-in |
| `TextAlign` is in a `Paragraph`'s `Style` | Not in the source. An RDL with `TextAlign` directly in the `Paragraph` was refused, on create and on update. The same RDL with it in the `Style` was accepted |

### Confirmed as the source states it

| Entry | Result |
| --- | --- |
| The `.rdl` part alone is enough | A create with only it succeeded. Fabric stored the RDL byte for byte and added `.platform` |
| `report_name` equals `displayName` | Another file name was refused with `MissingDefinitionParts`, on create and on update. A name with spaces was accepted |
| Embedded data | A report with entered data (`ENTERDATA`) rendered its rows |
| An update replaces the RDL | The new RDL was stored whole, and a static report updated to one with entered data rendered its rows. Refused updates left the stored RDL as it was |

### Also seen, not in the entry

- RDL schemas 2005/01, 2008/01, 2010/01 and 2016/01 were accepted on create, and a report in each of the three older ones rendered its text. A schema version that does not exist was refused on create and on update. On an update, an RDL with no namespace and one with an element outside the schema were refused, and text that is not XML was refused with `PaginatedReportInvalidRdlDefinition`.
- On an update, a second `.rdl` part under another name was accepted and dropped.
- The parts that `getDefinition` returns, `.platform` included, were accepted back in an update. A `.platform` part with another display name and a description changed neither on an update. On create, the description in it was used.
- A Power BI semantic model as the data source rendered its rows without a sign-in, through its XMLA address with the provider `OLEDB-MD`, and through the provider `PBIDATASET` with a full connection string. With a `PBIDATASET` connection string that lacked the identity settings, the create succeeded and the report did not render. The provider `SQL` with the XMLA address was accepted on an update, and the report did not render.

### Not tested

- Rows from the SQL analytics endpoint of a lakehouse. It needs a table in the lakehouse, and a sign-in set on the report's data source in the portal.

## Decisions

- `.platform` is left out. The source marks it as optional, and no create or update needed it.
- The RDL file is listed and not described: the client designs the report. The note holds the rules whose breach is refused with an error that does not name them (two on data sources, and the place of `TextAlign`), and the sign-in, without which a client would report a report as finished that shows no data.
- No RDL schema version is stated, since the common ones are accepted.
- That `definition.format` is left out is stated by the operations (`service_refusals` and `what-it-does.md`), not here. No request with a format was sent in these tests: the `evidence.md` cards of `fabric/677` and `fabric/679` record that Fabric refused `PaginatedReportDefinition` with `InvalidDefinitionFormat`.
- That an update replaces the RDL is stated by `fabric/679`, and changes nothing a client sends.
- What a semantic model needs is not in the entry: the provider and address that Microsoft documents worked, and nothing was refused on create.
