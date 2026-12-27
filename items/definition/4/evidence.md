# Item definition 4: copy-job

## Source

- [Copy job definition](https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/copyjob-definition): the part, its members, which are required, and the values of `jobMode`.
- [REST API capabilities for copy job](https://learn.microsoft.com/fabric/data-factory/copy-job-rest-api-capabilities): what an activity stands for, and more examples.

## Service behaviour

Tested on 2026-12-23, 2026-12-24, 2026-12-25 and 2026-12-27 (UTC) in a development tenant, with creates, updates and runs that copied between a warehouse, a lakehouse without schemas, a lakehouse with schemas, and files in a lakehouse, and from an Azure SQL database, read through an existing connection, to a lakehouse without schemas. Each result is what Fabric answered or stored, or the rows and files that arrived. Fabric refuses most wrong definitions with `UnknownError` and no reason, so each cause was found by changing one thing.

### Where the service differs from Microsoft's pages, or says more

Keep these as they are when the source is read again. Change one only on a new test.

| Entry | Result |
| --- | --- |
| `type` of an end is `LakehouseTable` | The second page also uses `Lakehouse` for it. Fabric refused `Lakehouse`, and `DataWarehouse` for a warehouse |
| `DataWarehouseTable` with `DataWarehouse` | Neither page names a warehouse. Fabric accepted this pair and the job ran. A lakehouse table type with a warehouse store was refused |
| `endpoint` for a warehouse | The source lists it as optional and does not say when it is needed. A create without it was accepted, and the run failed because the data source was null. The same definition with the warehouse's connection string ran |
| `properties`, `source`, `destination` and `activities` are required | A file without `properties`, one with only `source` and one with only `destination` were refused. A file without `activities` was accepted and gave a job with nothing to copy |
| `datasetSettings` is required | The source marks it as optional. Fabric refused an activity without it, on either side |
| `table` is needed | A create without it was accepted. The run failed, on either side |
| `writeBehavior` is needed for a lakehouse table | Fabric refused a create without it. For a warehouse it accepted one, and the rows were appended |
| `Overwrite` into a warehouse appends | Two runs of three rows left six, and with no `tableOption` two runs of seven rows left 14. In a lakehouse, two runs replaced the rows |
| `Merge` is not in the entry | The second page uses it. Fabric refused it for a lakehouse table, in both job modes. Into a warehouse, Fabric accepted a made-up value |
| `schema` for a warehouse destination | The run failed without it. A warehouse source and both kinds of lakehouse ran without it |
| `translator` is not required | The source marks it as required. A job without it ran and copied every column |
| `typeConversionSettings` is needed from a lakehouse table to a lakehouse table | The source marks it as required for every activity. Tested on 2026-12-27 with twelve decimal sizes from `decimal(5,2)` to `decimal(38,18)` and eight columns of other types, with and without mappings, and with and without schemas at either end. Without it, `Overwrite` and `Append` completed, but every decimal except `decimal(38,18)` was written to the files as `decimal(38,18)` while the table declared the source's type, and SQL refused to read it; the other types were right. `Upsert` failed with `FailedToUpsertDataIntoDeltaTable`, and decimals too large for `decimal(38,18)` failed with `IntegralTypeOverflow`. With it, all of these gave the source's types and values. Giving `type`, `physicalType`, `precision` and `scale` for a `decimal(12,2)` column did not replace it |
| `typeConversionSettings` may be empty | `{}`, an empty `typeConversion`, each of `allowDataTruncation` and `treatBooleanAsNumber` alone, and every true and false combination of the two gave the same result. Fabric stored `{}` as sent |
| `typeConversionSettings` from a lakehouse table to a Parquet file | Without it the run completed with the right values, but decimals became `decimal(38,18)` and dates became timestamps. With it the types were kept |
| `typeConversionSettings` is not needed in the other directions tested | From a lakehouse table to a warehouse, from a warehouse to a lakehouse or a warehouse, and from a Parquet file to a lakehouse table, types and values were right without it |
| An update that leaves out `typeConversionSettings` removes it | The next run made a table unreadable that SQL could read before |
| `physicalType` as `decimal(12,2)` | With `typeConversionSettings` and every column typed, the run failed with `DeltaNotSupportedDataType` |
| `jobMode` can be left out | The source marks it as required. Fabric stored `Batch` |
| `timeout` | Another form was accepted, and the run failed. A policy without a timeout was accepted and ran, although the source marks it as required |
| `changeDataSettings` for `CDC` from a warehouse | Fabric refused a job without it, without its `columns`, with two columns, or with a column without `type`. It accepted a column without `physicalType` |
| No `changeDataSettings` for `CDC` from a lakehouse table | With it, the run failed, with the change data feed of the table on or off. Without it, the first run copied every row; the next one failed with the feed off, and worked for a source table that had it on |
| `Upsert` for `CDC` from a lakehouse table | With the change data feed enabled, a second run applied one new and one changed row, into a warehouse and into a lakehouse. With `Append`, the second run failed, into both |
| `Append` for `CDC` from a warehouse to a lakehouse table | `Upsert` was accepted and every run failed. Into a warehouse, `Upsert` worked. With `Overwrite` into a lakehouse table, the second run left only the new row |
| `id` on an update with `CDC` | An update that sent the stored `id` went on from the last run. After one without it, the next run copied every row again |
| `fileName` or `fileExtension` for a file destination | Fabric refused a destination with neither. With only the extension, the file was named after the source schema and table |
| `location.type` is not needed for a lakehouse | Files were written and read without it |
| `firstRowAsHeader` is true when left out | A file read without it had its first row used as column names. With `false`, that row was copied as data. A written file had a header row without the setting, and none with `false` |
| `columnDelimiter` is a comma when left out | A file was written and read without it. With a semicolon, the file was written with semicolons |
| `id` can be left out of a create | Fabric stored a new GUID |
| `definition.format` is left out | Neither page names a value. Fabric refused a made-up one on a create, and `JSON` on a create, an update and a read of the definition, each with `InvalidDefinitionFormat`. It needed none |
| `database` is not needed for Azure SQL | A job without it ran and copied all 300 rows: the connection names the database |
| `changeDataSettings` for `CDC` from Azure SQL | The second page's example has none. Fabric refused a job without it, with `Upsert` and with `Append`, and accepted one with a column |
| `Upsert` for `CDC` from Azure SQL to a lakehouse table | The first run copied every row, and a second one, with nothing new in the source, completed and left the same rows. From a warehouse the same setting failed |
| Other part paths | A part with another name was ignored, and an empty job was created |

### Confirmed as the source states it

| Entry | Result |
| --- | --- |
| `jobMode` values | `Batch` and `CDC` were accepted, and another value was refused |
| `type` and `connectionSettings` of `source` | A definition without either was refused, and so was one without the inner `type` |
| `workspaceId` and `artifactId` | The run failed without either for a lakehouse, and without `artifactId` for a warehouse |
| `writeBehavior` for a lakehouse table | `Append`, `Overwrite` and `Upsert` worked, and another value was refused. The article's table spells the member `writeBehaviour`: that spelling had no effect |
| `upsertSettings.keys` | `Upsert` into a lakehouse table without it was refused. A repeated run changed the matching rows and added the new one |
| An Azure SQL source | `AzureSqlTable` with `AzureSqlDatabase` and the connection ID in `externalReferences` ran into a lakehouse table. `workspaceId` and `artifactId` were not sent for it. A table that is not in the database failed in the run, not on the create |
| `CDC` from a warehouse | A second run copied only rows above the last value of the column, for a number and for a date and time |
| Files | Delimited text was written, and read by file and by folder. Parquet was written and read. With `CDC`, a second run copied only the file added since the first, with and without `changeDataSettings` |
| `mappings` | The columns were renamed, and columns not listed were not copied |
| Several activities | Two activities in one job each filled their own table |
| An update replaces everything | The policy and the activities left out of an update were removed |

### Not tested

- `AzureBlobStorage`, its `container` and its location `type`: they come from the article alone. Connections to such an account exist, but no container with a file to read is known.
- Azure SQL as a destination: the tests only read from it. An Azure SQL source without a connection was accepted on the create and not run. The second page uses `AzureSqlDatabase` as the outer `type` too: Fabric refused that before it looked at the connection.
- A lakehouse end that also names a connection, as in the second page. Every lakehouse end tested ran without one.
- An Azure SQL source without `schema`. The table read was in another schema than `dbo` and was named with it.
- New rows in `CDC` from Azure SQL, since the source may not be changed, and `Append` in a run of it.
- Other stores and file types. The source gives no list.
- `typeConversionSettings` with an Azure SQL source, with delimited text files, and with decimals in a `CDC` job.

## Decisions

- `.platform` is left out. No create or update needed it, and an update with only that part was refused.
- Fabric took `Schema`, `Table` and `WriteBehavior` for the names in the entry, and a member Fabric does not know is dropped without an error. The entry uses the spelling of the source's examples.
- The entry holds the frame every job needs and the settings that a job fails or copies wrongly without. Left out from the source: `rootFolder` (tables and files were found without it), `readMethod` (left out or made up, the job ran), `physicalType` and the other column details, `tableOption` and the partition settings, `enableStaging`, `translator.type`, `retry`, `noTruncation`, the import and export settings, `policy` with its `timeout` (a job without it ran), `formatSettings` with `fileExtension` (`fileName` does the same), the interim table settings of `upsertSettings`, `storeSettings`, the compression, encoding, quote, escape, row delimiter and null settings of files, `fileSystem`, `bucketName`, and the Salesforce settings.
- `workspaceId` is noted as needed for a lakehouse only: a warehouse source ran without it, and a lakehouse did not.
- Two jobs written from the entry alone, one in each direction between a warehouse and a lakehouse, ran and copied the right rows. One of them renamed its columns.
- `tableOption`: a missing table was created in a lakehouse and in a warehouse without it. A made-up value made the run fail.
