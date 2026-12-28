# Item definition 4: copy-job

## Source

- [Copy job definition](https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/copyjob-definition): the part, its members, which are required, and the values of `jobMode`.
- [REST API capabilities for copy job](https://learn.microsoft.com/fabric/data-factory/copy-job-rest-api-capabilities): what an activity stands for, and more examples.

## Service behaviour

Tested on 2026-12-23, 2026-12-24, 2026-12-25, 2026-12-27 and 2026-12-28 (UTC) in a development tenant, with creates, updates and runs that copied between a warehouse, a lakehouse without schemas, a lakehouse with schemas, and files in a lakehouse, and from an Azure SQL database, read through an existing connection, to a lakehouse without schemas. Others copied from and to Azure Blob Storage, from an HTTP source, and from a warehouse in another workspace. Each result is what Fabric answered or stored, or the rows and files that arrived. Fabric refuses most wrong definitions with `UnknownError` and no reason, so each cause was found by changing one thing.

### Where the service differs from Microsoft's pages, or says more

Keep these as they are when the source is read again. Change one only on a new test.

| Entry | Result |
| --- | --- |
| `type` of an end is `LakehouseTable` | The second page also uses `Lakehouse` for it. Fabric refused `Lakehouse`, and `DataWarehouse` for a warehouse |
| `DataWarehouseTable` with `DataWarehouse` | Neither page names a warehouse. Fabric accepted this pair and the job ran. A lakehouse table type with a warehouse store was refused |
| `endpoint` for a warehouse | The source lists it as optional and does not say when it is needed. A create without it was accepted, and the run failed because the data source was null. The same definition with the warehouse's connection string ran |
| `properties`, `source` and `destination` are required | A file without `properties`, one with only `source` and one with only `destination` were refused |
| `activities` can be left out | Fabric accepted a file without it and gave a job with nothing to copy |
| `datasetSettings` is required | The source marks it as optional. Fabric refused an activity without it, on either side |
| `table` is needed | A create without it was accepted. The run failed, on either side |
| `writeBehavior` is needed for a lakehouse table | Fabric refused a create without it. For a warehouse it accepted one, and the rows were appended |
| `Overwrite` into a warehouse appends | Two runs of three rows left six, and with no `tableOption` two runs of seven rows left 14. In a lakehouse, two runs replaced the rows |
| `Merge` is not in the entry | The second page uses it. Fabric refused it for a lakehouse table, in both job modes. Into a warehouse, Fabric accepted a made-up value |
| `schema` | For a warehouse destination, the run failed without it. A warehouse source and both kinds of lakehouse ran without it. In a lakehouse with schemas, the table was then read from and written to `dbo`. From Azure SQL, the run failed without it for a table outside the default schema |
| `translator` is not required | The source marks it as required. A job without it ran and copied every column |
| `typeConversionSettings` is needed from a lakehouse table to a lakehouse table | The source marks it as required for every activity. Tested on 2026-12-27 with twelve decimal sizes from `decimal(5,2)` to `decimal(38,18)` and eight columns of other types, with and without mappings, and with and without schemas at either end. Without it, `Overwrite` and `Append` completed, but every decimal except `decimal(38,18)` was written to the files as `decimal(38,18)` while the table declared the source's type, and SQL refused to read it; the other types were right. `Upsert` failed with `FailedToUpsertDataIntoDeltaTable`, and decimals too large for `decimal(38,18)` failed with `IntegralTypeOverflow`. With it, all of these gave the source's types and values. Giving `type`, `physicalType`, `precision` and `scale` for a `decimal(12,2)` column did not replace it |
| `typeConversionSettings` may be empty | `{}`, an empty `typeConversion`, each of `allowDataTruncation` and `treatBooleanAsNumber` alone, and every true and false combination of the two gave the same result. Fabric stored `{}` as sent |
| `typeConversionSettings` from a lakehouse table to a Parquet file | Without it the run completed with the right values, but decimals became `decimal(38,18)` and dates became timestamps. With it the types were kept |
| `typeConversionSettings` is not needed in the other directions tested | From a lakehouse table to a warehouse, from a warehouse to a lakehouse or a warehouse, and from a Parquet file to a lakehouse table, types and values were right without it. From Azure SQL to a lakehouse table they were right with `{}` and without it. An `Upsert` with `CDC` from a warehouse to a lakehouse table does need it: see below |
| An update that leaves out `typeConversionSettings` removes it | The next run made a table unreadable that SQL could read before |
| `physicalType` as `decimal(12,2)` | With `typeConversionSettings` and every column typed, the run failed with `DeltaNotSupportedDataType` |
| `jobMode` can be left out | The source marks it as required. Fabric stored `Batch` |
| `timeout` | Another form was accepted, and the run failed. A policy without a timeout was accepted and ran, although the source marks it as required |
| `changeDataSettings` for `CDC` from a warehouse | Fabric refused a job without it, without its `columns`, with two columns, or with a column without `type`. It accepted a column without `physicalType` |
| No `changeDataSettings` for `CDC` from a lakehouse table | With it, the run failed, with the change data feed of the table on or off. Without it, the first run copied every row; the next one failed with the feed off, and worked for a source table that had it on |
| `Upsert` for `CDC` from a lakehouse table | With the change data feed enabled, a second run applied one new and one changed row, into a warehouse and into a lakehouse. With `Append`, the second run failed, into both. After two runs, decimals had the source's values in a warehouse and, with `typeConversionSettings` `{}`, in a lakehouse table |
| `delta.enableDeletionVectors` for `CDC` with `Upsert` from a lakehouse table | Tables made by Spark, which sets it to true, with one data file each. Into a warehouse, each run that copied a delete made while it was true also removed other rows, 11 to 43 in the first such run, and completed; an update or an added row alone did no harm. Set to false before the delete, only the deleted rows went, also when an earlier delete came before the first run of the job. Set to false after a delete that a job had still to copy, it was too late, and neither `REORG TABLE` with `PURGE` nor a rewrite of the source helped. Into a lakehouse table no other row was lost, in five checks |
| `delta.enableDeletionVectors` for `SCD2` | Into a lakehouse table, from two sources of 50 rows with one data file each, one row deleted in each. With it true, the run completed and closed the current version of all 49 other rows too. With it false, 49 stayed current. In another job, one delete and one changed row closed 47 others. Emptying the table and copying again would lose the history |
| Repair of a history hit this way | Each wrong version had `copyjob_valid_from` equal to `copyjob_valid_to`, and the version before it was closed at that moment. The row really deleted had no such second version. One statement in a notebook repaired two tables, with 49 and 47 wrong versions: `MERGE INTO history h USING (SELECT customer_id, copyjob_valid_from AS t FROM history WHERE copyjob_is_current = 'false' AND copyjob_valid_from = copyjob_valid_to) z ON h.customer_id = z.customer_id AND h.copyjob_valid_to = z.t WHEN MATCHED AND h.copyjob_valid_from = h.copyjob_valid_to THEN DELETE WHEN MATCHED THEN UPDATE SET copyjob_valid_to = '', copyjob_is_current = 'true'`. The second then had the rows of its source. On the first, with deletion vectors set to false at the source, the next run was right for a changed and a deleted row, without a reset. Where the job has run again after the damage, a key can have a later version, and the statement would leave it with two current ones. In such a table, of 100 versions with one current, the reopened version was ended where the later one starts: 51 versions were left, 49 of them current, equal to the source |
| `REORG TABLE ... APPLY (PURGE)` on the source of an `SCD2` job | On 2026-12-28, lakehouse to lakehouse, from two tables of Spark with 49 rows each after a delete. After the first run deletion vectors were set to false in both, and `REORG` was run on one of them only. Then one row was deleted and one changed in both. The next runs completed: without `REORG` both changes arrived, after it neither did, and one more run did not bring them. The change data feed of the source held both. In another job, changes made after that next run arrived again. Why is not known |
| Reset of an activity with `SCD2` | On 2026-12-28, into two lakehouse tables of 51 versions each, neither of them emptied. The activity was reset with Fabric 173, and the next run completed. It replaced every version of each row still in the source by the present one, said to be valid since 1900-01-01: 50 versions were left, and the old version of a changed row was gone. The closed version of a deleted row stayed. The run after a reset merges on the key alone, an ordinary one on the key and `copyjob_is_current` |
| Way back after such a reset | In a notebook, `INSERT OVERWRITE history SELECT * FROM history VERSION AS OF <the version before that run>` gave one of the tables its 51 versions back, and the next run handled a changed and a deleted row right, without another reset. `RESTORE TABLE` was refused with `DELTA_ADDING_DELETION_VECTORS_DISALLOWED`. It needs the old files, so no vacuum since. Where an ordinary run came after the reset, which was not tested, its changes would be lost too |
| Rows lost at a warehouse | They came back when the property was set to false, the warehouse table emptied, the activity reset with Fabric 173 and the job run. Without emptying the table, `Upsert` added every row again, and so did `Append` from a warehouse: 405 rows became 810. `Upsert` into a lakehouse table did not |
| `SHOW TBLPROPERTIES` | It lists `delta.enableDeletionVectors` as true although nobody set it, and `delta.enableChangeDataFeed` only after it was set |
| `SCD2` for `CDC` from a lakehouse table to a lakehouse table | No page gives the value. With `upsertSettings.keys` and `typeConversionSettings` `{}`, a second run kept the old version of a changed row and added the new one. The added columns are `copyjob_valid_from`, `copyjob_valid_to` and `copyjob_is_current`, all text; an open end is an empty text |
| `CDC` from a warehouse to a lakehouse table | `Append` worked. `Upsert` failed in every run without `typeConversionSettings`, with only `Activity failed because an inner activity failed`. With it, `{}` or filled, three jobs ran, and a later run applied changed and new rows. Into a warehouse, `Upsert` worked. With `Overwrite` into a lakehouse table, the second run left only the new row |
| `id` on an update with `CDC` | An update that sent the stored `id` went on from the last run. After one without it, the next run copied every row again |
| `fileName` or `fileExtension` for a file destination | Fabric refused a destination with neither. With only the extension, the file was named after the source schema and table |
| `location.type` is not needed for a lakehouse | Files were written and read without it |
| `firstRowAsHeader` is true when left out | A file read without it had its first row used as column names. With `false`, that row was copied as data. A written file had a header row without the setting, and none with `false` |
| `columnDelimiter` is a comma when left out | A file was written and read without it. With a semicolon, the file was written with semicolons |
| `id` can be left out of a create | Fabric stored a new GUID |
| `definition.format` is left out | Neither page names a value. Fabric refused a made-up one on a create, and `JSON` on a create, an update and a read of the definition, each with `InvalidDefinitionFormat`. It needed none |
| `database` is not needed for Azure SQL | A job without it ran and copied all 300 rows: the connection names the database |
| `changeDataSettings` for `CDC` from Azure SQL | The second page's example has none. Fabric refused a job without it, with `Upsert` and with `Append`, and accepted one with a column |
| `Upsert` for `CDC` from Azure SQL to a lakehouse table | The first run copied every row, and a second one, with nothing new in the source, completed and left the same rows. From a warehouse the same setting failed without `typeConversionSettings` |
| Other part paths | A single part with another name was stored as `copyjob-content.json`. `copyjob-content.json` sent together with a part of another name was refused with `UnknownError` |
| Change column types | `Int64`, `Int32` and `DateTime` brought the new rows of `bigint`, `int` and `date` columns. A `date` column declared as `Date` brought none in three later runs, and each completed |
| `Upsert` into a lakehouse table made by Spark | The run failed with `FailedToUpsertDataIntoDeltaTable`: the writer feature `appendOnly` is not supported. Such a table has Delta writer version 7, but the version is not the cause: tables that a copy job made have it too, and a second `Upsert` into two of them gave the right rows. Rewritten with reader version 1, writer version 2 and deletion vectors off, the same job ran |
| `escapeChar` for text files | Without it a quote was written as `\"`, and a standard reader lost rows. With `escapeChar` `"` alone, all 1,000 rows were read back right. A copy job that read a file with doubled quotes needed it too: with it all 1,000 rows were right, and without it the run failed with `DelimitedTextBadDataDetected`. `quoteChar` and `encodingName` changed nothing. The file was not opened in Excel |
| Files without a header row | `name` together with `ordinal` was refused in the run. `ordinal` alone, from 1, gave the right columns. With `type` beside it and `typeConversionSettings` `{}`, they were typed in a new lakehouse table and a typed warehouse table |
| Types of text files | Without mappings every column of a CSV file arrived as text. A JSON file, with filled `typeConversionSettings`, gave `bigint` and `float`, and so did one with neither mappings nor `typeConversionSettings`; text and time arrived as text. With the wanted `type` on the source of each mapping, only `name` on its destination and `typeConversionSettings` `{}`, a CSV file was typed in a new lakehouse table and in a warehouse table, present or missing, and from Blob Storage in a new warehouse table. Without `{}` it failed into a warehouse |
| A CSV file appended to a typed lakehouse table | Without types and `typeConversionSettings` the run completed, and neither SQL nor Spark could read the table any more, the old rows included. It was the same for a table made by Spark and one made by a copy job. With the wanted types and `{}`, and with `{}` alone, all 80 rows were right and the types kept |
| Forms for types that failed | `type` on the destination of one column, or of every column without `typeConversionSettings`, gave text in a lakehouse table, and so did one column left without a type. Into a typed warehouse table, types on the destination of every column were refused with `DWCopyCommandOperationFailed`, with and without `typeConversionSettings` |
| The size of a decimal | From a text file, a new table gets `decimal(38,18)`. The wanted size came only with `physicalType`, `precision` and `scale` on the destination of every column, with `{}`; for a new warehouse table also with `type` on both ends |
| A missing warehouse table | It was created without the NOT NULL of the source, and with `varchar(8000)` for text |
| A `date` from a warehouse to a CSV file | It was written with a time, also with `typeConversionSettings` `{}`. None of the other settings tried changed it, and none gave an error: `dateTimeFormat` and `dateFormat` in `typeConversionSettings`, with and without types in the mappings, `typeConversion` in `translator`, `format` on a mapping, and `sqlReaderQuery`. A view with `CAST(... AS varchar(10))` as the source table gave plain dates in all 520 rows and kept the times of a `datetime2` column. The file was written to a lakehouse |
| `Batch` run again | Everything was copied again: with `Append`, 100 rows became 200 |
| `folderPath` in a lakehouse | It starts below `Files` |
| A warehouse in another workspace | As a source, it ran with its `artifactId` and `endpoint` alone, and gave the same rows as with `workspaceId` |
| `AzureBlobStorage` | CSV files were read from it, and one was written to it. `OPENROWSET(BULK ...)` on a SQL endpoint read files of this storage account. It does not use the connection, so another account may refuse it |
| `HttpServer` | A public CSV file was read, with the connection in `externalReferences`, `location.type` `HttpServerLocation` and `relativeUrl`. The names are those of a pipeline copy activity. As a destination it was not tested |
| `endPoint` | Fabric stores `endpoint` under this spelling. A job with either ran |
| `.schedules` | Read back as a third part once a job has a schedule. An update without it left the schedule as it was |

### Confirmed as the source states it

| Entry | Result |
| --- | --- |
| `jobMode` values | `Batch` and `CDC` were accepted, and another value was refused |
| `type` and `connectionSettings` of `source` | A definition without either was refused, and so was one without the inner `type` |
| `workspaceId` and `artifactId` | The run failed without either for a lakehouse, and without `artifactId` for a warehouse |
| `writeBehavior` for a lakehouse table | `Append`, `Overwrite` and `Upsert` worked, and a value outside these and `SCD2` was refused. The article's table spells the member `writeBehaviour`: that spelling had no effect |
| `upsertSettings.keys` | `Upsert` into a lakehouse table without it was refused. A repeated run changed the matching rows and added the new one |
| An Azure SQL source | `AzureSqlTable` with `AzureSqlDatabase` and the connection ID in `externalReferences` ran into a lakehouse table. `workspaceId` and `artifactId` were not sent for it. A table that is not in the database failed in the run, not on the create |
| `CDC` from a warehouse | A second run copied only rows above the last value of the column, for a number and for a date and time |
| Files | Delimited text was written, and read by file and by folder. Parquet was written and read. With `CDC`, a second run copied only the file added since the first, with and without `changeDataSettings` |
| `mappings` | The columns were renamed, and columns not listed were not copied |
| Several activities | Two activities in one job each filled their own table |
| An update replaces everything | The policy and the activities left out of an update were removed |

### Not tested

- Azure SQL as a destination: the tests only read from it. An Azure SQL source without a connection was accepted on the create and not run. The second page uses `AzureSqlDatabase` as the outer `type` too: Fabric refused that before it looked at the connection.
- A lakehouse end that also names a connection, as in the second page. Every lakehouse end tested ran without one.
- New rows in `CDC` from Azure SQL, since the source may not be changed, and `Append` in a run of it.
- Other stores and file types. The source gives no list.
- Deletion vectors in a source of more than one data file, or one not made by Spark. `SCD2` into a warehouse.
- `OPTIMIZE` on a source, and `REORG TABLE ... APPLY (PURGE)` before the next run of a job with `Upsert` or into a warehouse: whether they skip changes too.
- Typed beside untyped source columns into a lakehouse table.
- A warehouse in another workspace as the destination.
- The way out of a waiting delete before a run has lost rows.
- A delete in a warehouse or Azure SQL source.
- The form of audit columns: `source.additionalColumns` was stored and had no effect. The portal can add them, and a job made there has to be read back.
- `.schedules` sent in a create or an update.

## Decisions

- `.platform` is left out. No create or update needed it, and an update with only that part was refused.
- Fabric took `Schema`, `Table` and `WriteBehavior` for the names in the entry. A member Fabric does not know causes no error: directly under `properties` it was dropped, and in an activity's `source` it was stored and had no effect. The entry uses the spelling of the source's examples.
- The entry holds the frame every job needs and the settings that a job fails or copies wrongly without. Left out from the source: `rootFolder` (tables and files were found without it), `readMethod` (left out or made up, the job ran), `physicalType` and the other column details, `tableOption` and the partition settings, `enableStaging`, `translator.type`, `retry`, `noTruncation`, the import and export settings, `policy` with its `timeout` (a job without it ran), `formatSettings` with `fileExtension` (`fileName` does the same), the interim table settings of `upsertSettings`, `storeSettings`, the compression, encoding, quote, row delimiter and null settings of files, `fileSystem`, `bucketName`, and the Salesforce settings.
- `workspaceId` is noted as needed for a lakehouse only: a warehouse source ran without it, and a lakehouse did not.
- Two jobs written from the entry alone, one in each direction between a warehouse and a lakehouse, ran and copied the right rows. One of them renamed its columns.
- `tableOption`: a missing table was created in a lakehouse and in a warehouse without it. A made-up value made the run fail.
