# Item definition 35: semantic-model

## Source

- [SemanticModel definition](https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/semantic-model-definition): the two formats, the parts and which of them are required.
- [Power BI Desktop project semantic model folder](https://learn.microsoft.com/en-us/power-bi/developer/projects/projects-dataset), linked from the article: which `version` of `definition.pbism` goes with which format.
- [Tabular Model Definition Language](https://learn.microsoft.com/en-us/analysis-services/tmdl/tmdl-overview), linked from the article: the files and sub-folders of `definition/`.
- [Schema of definition.pbism, 1.0.0](https://developer.microsoft.com/json-schemas/fabric/item/semanticModel/definitionProperties/1.0.0/schema.json), named in the article's example: the members of `definition.pbism`.

## Service behaviour

Tested on 2026-12-23 and 2026-12-24 (UTC) in a development tenant, with creates and updates of semantic models that differed in one part or setting. Each result is what Fabric answered, what it returned as the stored definition, or what a DAX query returned.

### Where the service differs from Microsoft's pages, or says more

Keep these as they are when the source is read again. Change one only on a new test.

| Entry | Result |
| --- | --- |
| `defaultPowerBIDataSourceVersion` is required | Not in the source. Without it, `TMDL` and `TMSL` creates both failed with `Dataset_Import_FailedToImportDataset`, which says that only V3 models are supported |
| `definition/model.tmdl` is required | The source requires the folder and names no file. A create without the file and an update without it, each with every other file, failed with the same error, since it holds that property. `definition.pbism` and this file alone made an empty model |
| `definition/database.tmdl` can be left out | The create succeeded and stored compatibility level 1700. `model.bim` without `compatibilityLevel` did the same |
| `compatibilityLevel` on an update | Left out, a model at 1604 was raised to 1700, in both formats. Sending 1604 to a model at 1700 or 1702 succeeded and left the level as it was |
| The files in the sub-folders end in `.tmdl` | A table file ending in `.txt` was ignored without an error, and the model had no table |
| `$schema` is not in the entry | The schema requires it. A create without it succeeded and stored the same content |
| `version` is a text such as `5.0` | `4.0`, `4.2`, `5.0`, `5.1` and `6.0` were accepted with `TMDL`, and `1.0`, `4.2` and `5.0` with `TMSL`. `9.0` was refused as unrecognized. In every definition read back the version was `4.2`, whatever was sent |
| `qnaEnabled` on an update | With `settings` empty, a stored `true` stayed. With `settings` left out, a stored `false` stayed. The entry does not say so, since nothing is lost |
| `qnaLsdlSharingPermissions` on an update | Left out, a stored 1 was cleared. A model created with 0 is returned without the member |
| `diagramLayout.json` is not in the entry | The source lists it as an optional part. Two creates with it succeeded, and it was in no definition read back, in either format |
| `definition/dataSources.tmdl` is not in the entry | The TMDL page lists it. A create with a structured data source failed with an error about the source's credential |

### Confirmed as the source states it

| Entry | Result |
| --- | --- |
| `definition.pbism` and its `version` are required | A create without the part, in both formats, and an update without it failed with `Workload_FailedToParseFile`, and so did a create without `version` |
| `TMDL` or `TMSL`, not both | A create with both kinds of file failed. A format sent with only the other format's files, or with neither, was refused with `MissingDefinitionParts`, and an unknown format with `InvalidDefinitionFormat` |
| `version` `1.0` allows only `TMSL` | With `TMDL` files the create failed, asking for `model.bim`. The entry leaves this out: the version it names takes either format |
| `settings` can be left out | The create succeeded |
| `qnaLsdlSharingPermissions` is 0 or 1 | Both were accepted, and 2 was refused |
| The other `definition/` files | One create with a relationship, an expression, a function, a role, a perspective and a culture returned each in its own file |
| An update replaces the whole model | A table file left out deleted the table: a query on it failed, and the table that was sent kept its data. This held for calculated and for imported data, without `options.allowPurgeData`. A `model.bim` with one table, sent to the model above, deleted its other table, relationship, expression, function, role, perspective and culture |

Models that were queried with DAX: calculated tables in both formats, a table with literal data in a Power Query expression, and a Direct Lake table on a lakehouse. Each returned the right values after a refresh. Before one, the calculated and the Direct Lake model could not be queried.

### Not tested

- The `Copilot/` files of a model that was prepared for Copilot in Power BI. This needs a person to prepare one there.
- `dataSources.tmdl` with a credential, because the tests were to use none.
- What the two values of `qnaLsdlSharingPermissions` let users do. The meanings are the schema's.

## Decisions

- `.platform` is left out. The article does not list it as a part, and no create or update needed it.
- `definition/model.tmdl` is marked as required because it is where the required property belongs. Fabric also accepted the whole model in `definition/database.tmdl`, or in one file with another name, and a table file not named after its table. It returned them all in the layout the entry lists.
- `model.bim` and the `definition/` files are listed and not described: they hold the model the client designs. The rules that hold for the model in both formats are in the `note` and `on_update` of the whole definition.
- The `Copilot/` files are left out. The article shows them only in an example, and creates with the instructions, version, example prompts and settings files succeeded but returned none of them.
- The files of a Power BI project that the article does not list, such as `.pbi/`, `DAXQueries/` and `TMDLScripts/`, are left out.
- The format an operation uses when none is given belongs to the operation, not here. Creates without `format` succeeded with `TMDL` files and with `model.bim`.
