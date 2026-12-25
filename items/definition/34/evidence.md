# Item definition 34: report

## Source

- [Report definition](https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/report-definition): the two formats, the parts, which are required with each format, and the shape of a field reference and a visual query. Its example gives the roles of `barChart`, `Series` included.
- [Power BI Desktop project report folder](https://learn.microsoft.com/en-us/power-bi/developer/projects/projects-report), linked from the article: the files under `definition/`, the naming rule, the `version` of `definition.pbir` and the `byConnection` rule for the REST API.
- Microsoft's JSON schemas: [definitionProperties 2.0.0](https://developer.microsoft.com/json-schemas/fabric/item/report/definitionProperties/2.0.0/schema.json), [versionMetadata 1.0.0](https://developer.microsoft.com/json-schemas/fabric/item/report/definition/versionMetadata/1.0.0/schema.json), [report 3.1.0](https://developer.microsoft.com/json-schemas/fabric/item/report/definition/report/3.1.0/schema.json), [pagesMetadata 1.0.0](https://developer.microsoft.com/json-schemas/fabric/item/report/definition/pagesMetadata/1.0.0/schema.json), [page 2.0.0](https://developer.microsoft.com/json-schemas/fabric/item/report/definition/page/2.0.0/schema.json) and [visualContainer 2.0.0](https://developer.microsoft.com/json-schemas/fabric/item/report/definition/visualContainer/2.0.0/schema.json): the required members, types and limits, and the page order.
- The [powerbi-report-cli skill](https://github.com/microsoft/skills-for-fabric/tree/main/plugins/powerbi-authoring/skills/powerbi-report-cli) in Microsoft's skills-for-fabric: `2.0.0` in `version.json`, the roles of the other visuals and the numbers of `Function`.

## Service behaviour

Tested on 2026-12-24 and 2026-12-25 (UTC) in a development tenant, with creates and updates of reports that differed in one part or setting, on a semantic model with one imported table and one measure. Each result is what Fabric answered, what it returned as the stored definition, or what an export of the report to PDF showed. "Drawn" means that the PDF showed the visual with the right values.

### Where the service differs from Microsoft's pages, or says more

Keep these as they are when the source is read again. Change one only on a new test.

| Entry | Result |
| --- | --- |
| `version` of `version.json` is `2.0.0` | The schema only gives a pattern. Fabric accepted `1.0.0`, `2.1.0` and `9.0.0`, but the PDF took minutes and its page was blank. The report with `1.0.0` was blank in two exports, and was drawn after an update to `2.0.0` alone |
| `definition/pages/pages.json` can be left out | The skill marks it as required. A report without it was created, read back without it and drawn |
| Without `pages.json`, pages follow `displayName` | The schema says so. Three pages whose folders, names and display names each sorted differently were listed by the service in the order of their display names. `pageOrder` set another order, and a page left off it came last |
| The pattern of `page` and `visual` | A folder whose name breaks it is ignored. A page folder with a space, holding a page with a valid `name`, was refused because the definition had no pages. A visual folder with a space and one with a dot were dropped without an error |
| `name` follows the same pattern | The project page states it. A page name and a visual name with a space, each in a valid folder, were refused for unsupported characters |
| A folder need not equal the `name` in its file | A page and a visual in folders with other names were stored in those folders and drawn |
| `themeCollection` can be `{}` | Every example has a base theme. The report was drawn with default colours. A built-in base theme that was named without its file was accepted too, and its own colours were drawn |
| `height` and `width` of `page.json` are required | They are not in the schema's list of required members, but their descriptions make them optional only for `DeprecatedDynamic`. With `FitToPage`, the create without them succeeded, but the page was about twice as wide as 1280, so the visual was drawn at half its share of the page |
| `nativeQueryRef` is not in the entry | The skill says that an aggregation needs it in one form. Aggregations without it, and with the form the skill warns of, were drawn |
| `queryRef` is any text unique in the visual | Text that named no field was drawn. With the same text for two fields of a table, the second column repeated the first |
| A total needs a measure or an aggregation | A plain number column was accepted everywhere. In `Y` of `barChart`, the one chart tried, and in `Data` of `cardVisual` nothing was drawn. In `Values` of `tableEx` and `pivotTable` each value got its own row and nothing was summed |
| `slicer` takes a column | A slicer with a measure was accepted and showed only its title |
| The roles in the note on `queryState` | Fabric does not check that the needed roles are there. `cardVisual` with `Values`, and `barChart` with `Values` in place of `Y`, were accepted and showed no value |
| `Function` 2 is a distinct count | 2 gave 3 and 5 gave 6 for a column of six rows with three values |
| Other schema versions than those in the notes | `report` 3.3.0, `page` 2.1.0 and `visualContainer` 2.9.0 together were accepted and drawn, and `visualContainer` 1.0.0 was accepted. `visualContainer` 9.9.9 was refused. `definitionProperties` 1.0.0 was refused, because it expects another form of `byConnection` |
| `definition.format` is not in the entry | The files decide. The files of `PBIR` sent as `PBIR-Legacy` were read back as `PBIR`, and the single file `report.json` sent as `PBIR` was read back as `PBIR-Legacy`. An unknown value was refused with `InvalidDefinitionFormat` |
| `query` can be left out | A visual without it was accepted and stored |

### Confirmed as the source states it

| Entry | Result |
| --- | --- |
| The required parts | A create without `definition.pbir`, `definition/version.json`, `definition/report.json` or `page.json` was refused, and so was an update without `definition.pbir`. A page without a visual was accepted |
| `$schema` is required | Left out of each of the six files in turn, and refused each time. An address on another host was refused |
| The required members | Each was refused when left out, except `height` and `width` of `page.json` (see above). `datasetReference` and `SourceRef` were sent empty instead, and were refused. A member the schema does not define was refused |
| `version` of `definition.pbir` | Left out or `9.0`, it was refused. With `1.0`, Fabric asked for the single file `report.json` |
| `byConnection` | `byPath` was refused. `semanticmodelid=` with only the ID was enough, also for a model in another workspace. Fabric stored a longer connection string that holds the same ID |
| `name` | Two pages, or two visuals on one page, with the same name were refused. So was a page name of 51 characters; the schema allows 50 |
| `displayOption` | All five values of the schema were accepted, and another was refused |
| The visuals | `tableEx`, `barChart`, `columnChart`, `clusteredColumnChart`, `lineChart`, `areaChart`, `pieChart`, `donutChart`, `pivotTable`, `cardVisual` and `slicer` were drawn, the bar, column, line and area charts also with `Series` |
| `Function` | 0 to 5 gave the sum, average, distinct count, minimum, maximum and count |
| An update replaces the whole definition | Visuals and a page that were left out were gone from the report. A definition read and sent back unchanged was accepted and read back the same, `.platform` and the longer connection string included. Sent back with one page title changed, only that title differed |

A field that is not in the model and an unknown `visualType` were stored without an error. The PDF showed an error in place of each visual.

The older single file `report.json` with `definition.pbir` was accepted, returned as `PBIR-Legacy` and drawn. A `PBIR` report could not be read as `PBIR-Legacy`.

A report written from the entry alone, with a column chart and a table on two pages, was opened in the portal on 2026-12-25: both pages showed the right values. The other visuals were seen in exported PDFs.

### Not tested

- The files the entry leaves out, other than the single `report.json`. No rule in the entry rests on them.

## Decisions

- The entry holds what a report with working visuals needs. Bookmarks, mobile layouts, report measures, images, custom themes, custom visuals, filters, formatting and visual groups are left out. The schemas describe them.
- The files with a few simple members are given as notes and not described: it is shorter, and the reports sent need nothing more. `field` is described, since its nesting is easy to get wrong.
- The limit of 50 characters and the uniqueness of `name` are left out: the refusal states them.
- The single file `report.json` is left out. It is the older form of the same report, and the project page says it does not support outside editing.
- `on_update` says to send back every part to keep, because the entry does not list all the parts an existing report can have.
- The schema versions are noted and not given as `values`, since Fabric accepts others. Those in the entry were tested together. `definitionProperties` 2.0.0 is given in full because its address has another form.
- `displayOption` names three of the five accepted values. The schema marks the other two as deprecated.
- `.platform` is left out. The article does not list it as a part, and no create or update needed it.
