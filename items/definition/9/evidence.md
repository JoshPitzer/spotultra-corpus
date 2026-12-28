# Item definition 9: dataflow

## Source

- [Dataflow definition](https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/dataflow-definition): the parts, which are required, and the members of `queryMetadata.json` and of an `.mdf` file.
- [Public APIs capabilities for Dataflow Gen2](https://learn.microsoft.com/en-us/fabric/data-factory/dataflow-gen2-public-apis): read for comparison. It gave the other part name, the publish step and the destination limit below.
- [Data destinations and managed settings](https://learn.microsoft.com/en-us/fabric/data-factory/dataflow-gen2-data-destinations-and-managed-settings): how a destination is written in `mashup.pq`, used for the tests of a destination.

## Service behaviour

Tested on 2026-12-23, 2026-12-24, 2026-12-25, 2026-12-27 and 2026-12-28 (UTC) in a development tenant, with creates, updates and runs of dataflows that differed in one setting or part. Most queries held their own data, so that no connection was needed. Existing connections were used for an Azure SQL database, lakehouses, a warehouse and a public OData service. Each result is what Fabric answered or stored, how the run ended, or what a query of the dataflow returned.

A create checks little: most mistakes are accepted and show only in a run or when the definition is read back.

### Where the service differs from Microsoft's pages, or says more

Keep these as they are when the source is read again. Change one only on a new test.

| Entry | Result |
| --- | --- |
| `queriesMetadata` is required | The source marks it as optional, and a create without it is accepted. The run then failed with `InvalidQueriesMetadata`, which says it must not be empty, and the query could not be read |
| `queryName` is the name of a query in `mashup.pq` | Not in the source. With another name, or an extra entry for a query that does not exist, the create was accepted and the run failed with `ModelBuilderEvaluationQueryNotFound` |
| A query left out can only be used by others | Not in the source. With two queries and only the second listed, the run completed and the second returned the right rows, computed from the first. A query of the first itself was refused, because the name was not found |
| `queryId` is any ID | Not in the source. Text that is not a GUID was accepted, and the dataflow ran |
| `mashup.pq` holds the line `section Section1;`, and only attributes stand before it | Seen only in the source's example. Without it the create was accepted and the run failed with `ModelBuilderInvalidMashupError`. On 2026-12-28 a file with `[StagingDefinition = [Kind = "FastCopy"]]` as its first line and the section as its second ran, wrote its table and kept the line |
| Every source and destination needs a connection | Not in the source. A query on a lakehouse without `connections` was accepted, and the run failed because credentials are required. The error named the data source by the kind `Lakehouse` and the path `Lakehouse`, as in the source's example. On 2026-12-28 a query on a public OData address without `connections` answered that credentials are required. With an anonymous connection the same address was read |
| The `.mdf` file is tied to a query in `mashup.pq` | Seen only in the source's example. Without the query, or without its `ItemType` mark, the create was accepted and the file was dropped. With another file name than the query's, the definition could no longer be read. An entry in `queriesMetadata` was not needed to store the file |
| `connectionId` is JSON text with `ClusterId` and `DatasourceId` | Seen only in the source's example. With the `gatewayId` and the `id` that Fabric returns for the connection, a dataflow that reads an Azure SQL database ran. With the plain ID the run failed because credentials are required, and with `DatasourceId` alone a query of the dataflow failed for the same reason |
| `path` and `kind` of a connection are not in the entry | The source lists them. Without both, the run completed, and with two such connections a query returned the right rows. A warehouse destination was written with its connection given that way too. With both, equal to the path and type that Fabric returns for the connection, it ran too. With other values and the right ID, a query failed because credentials are required. On 2026-12-28 a lakehouse was read with the right ID, the right `kind` and another `path` |
| A data destination works | The public APIs page says it cannot be set through a definition. A dataflow with one aimed at a warehouse, with its connection, ran, and the new table held the three rows. The destination had the kind `Manual`, a mapping for each column, a fixed schema and the update method `Replace`, and the query was staged. The same dataflow without a connection failed with a general error and wrote no table |
| A lakehouse as a data destination works | Tested on 2026-12-27 with a lakehouse without schemas and a connection of the type `Lakehouse`. A dataflow with one query, and one with two, ran, and each query filled its own new table with the right rows. The destination had the kind `Automatic`, and the queries were not staged. In an earlier test without a connection, the run failed with a general error and wrote no table |
| The type of a connection | Not in the source. On 2026-12-28 a connection of the type `Lakehouse` served `Lakehouse.Contents`, one of the type `Warehouse` served `Fabric.Warehouse`, and one of the type `SQL` served `Sql.Database`. `Sql.Database` on a warehouse, with only a connection of the type `Warehouse`, failed because credentials are required |
| How a script reaches a table | Microsoft's pages show the steps of a lakehouse and of a warehouse, not the step of a schema in a lakehouse. On 2026-12-28 the form of the entry read tables in a lakehouse without schemas, in one with schemas and in a warehouse. Two dataflows then differed only in `EnableFolding` false in the query that reads a lakehouse table, and both filtered a date column with `>= #date(2026, 1, 1)`. With the setting the run failed with `ActionUserFailure` and no cause, and a query of the dataflow named it: the operator < cannot be applied to DateTime and Date. Without it the run completed and wrote the 250 right rows. So only the second query, which names the target, has the setting. With `HierarchicalNavigation` true, a lakehouse without schemas lists its tables under `dbo` |
| The form of a destination | Microsoft's pages show the `Automatic` attribute and the second query, not the `Manual` record. On 2026-12-28 the form of the entry ran in all three kinds of store: `Automatic` with `IsNewTarget` true on new and on existing tables, `Replace` with `IsNewTarget` and `AllowCreation` true on existing tables, and `Append` with both false on existing tables. `Append` with both true ran on new tables, on the same tables again and on tables made by another dataflow, and each run added its rows to those already there. In a warehouse, a dynamic schema and a query that was not staged each worked on a first load, also with an older form |
| Forms of a destination that were refused | On 2026-12-28 the second query failed as one expression (it "has no named steps") and as one named step (its last step "is not a navigation pattern"). Without `EnableFolding` false, a destination through a schema step failed with `ActionUserFailure` and no cause; `loadEnabled` false, `CreateNavigationProperties` false and more steps did not help. Without the schema step but with `HierarchicalNavigation` true, a lakehouse without schemas took the first load only: a load into the existing table failed, and so did reading. Without the schema step in a lakehouse with schemas, the table landed in `dbo`, also with the schema written before the table name, and the run completed. A failed run can have written some of its tables |
| `Automatic` can change column names | Not in the source. On 2026-12-28 the column `Amount (USD)` became `Amount _USD_` in a lakehouse, and the run completed. With `Manual` the name was kept |
| Another `TypeSettings` kind than `Table` | Not in the source. On 2026-12-28 one run with an invented kind, and seven runs that tried other kinds for a file, completed and wrote nothing. Eight more attempts at a file failed. Later the same day two more dataflows tried the kinds `File`, `Binary`, `DelimitedText`, `Csv`, `Document` and `Text` and other ways to a file. Their runs completed or failed, and none wrote a file |
| Columns that a lakehouse drops | On 2026-12-28 a column of the type time, duration, datetimezone or binary was missing from the new table, and the run completed. One run for each type, with `Automatic` |
| Columns that a warehouse drops | On 2026-12-28 one query with thirteen column types was written with `Automatic` to a new warehouse table and to a new lakehouse table. Both runs completed. The warehouse table lacked the columns of the types `Currency.Type`, time, duration, datetimezone and binary, and the lakehouse table those of the last four only. `Int64.Type`, `Int32.Type`, number, `Double.Type`, `Decimal.Type`, `Percentage.Type`, logical and text arrived in both. With `Manual` and a mapping for each column, `Currency.Type` arrived in a warehouse as a decimal with four places, in 4 of 4 dataflows |
| An existing table with deletion vectors | Not in the source. On 2026-12-28 every run into lakehouse tables made with deletion vectors failed with `ActionUserFailure` and no cause, with `Manual` and `Replace`. The logs of these tables gave `minWriterVersion` 7. A twin made without deletion vectors, with `minWriterVersion` 2, was filled. On one table `delta.enableDeletionVectors` was then set to false, and the next run failed the same way. The feature was dropped from it with `DROP FEATURE`, which left `minWriterVersion` 7, and the next run failed too. A new table with the same columns, made with the property false, was filled, also after it had taken the old name. Whether the writer version is the cause was not tested by itself |
| An SQL statement in the script | Not in the source. On 2026-12-28 `Sql.Database` with `Query` ran. `Fabric.Warehouse` refused every form of a statement |
| `allowNativeQueries` | On 2026-12-28 a statement ran with true and with the setting left out, and failed with false, twice each |
| Sources that differ in privacy level | Not in the source. On 2026-12-28 an organizational and a public source joined in one query failed with `FirewallCombination`, twice. Read in their own queries and joined in a third, they ran |
| `loadEnabled` | On 2026-12-28 the warehouse's log showed that true reads the rows from the staging lakehouse, and false inserts them directly. Parameters without the setting made the run fail with no cause, twice, and with false it completed. A broken query with false and no destination completed, and with true it failed. A function, a list, a text and a number completed without the setting |
| `documentLocale` left out | On 2026-12-28 the text `05.03.2025` became 3 May without the setting and with `en-US`, and 5 March with `de-DE`. The text `1.234,50` became a number only with `de-DE`. With `de-CH` the text `1'234.50`, with the straight apostrophe, was an error, and with the curly one it became 1234.5 |
| `computeEngineSettings` left out | The source gives true as the default of `allowFastCopy`. Without the object, Fabric stored false. On 2026-12-28, with the object sent as `{}` or with only `maxConcurrency`, nothing was stored for it, and true was not returned when sent. That it is then on is taken from the source |
| Characters in a query name | Not in the source. On 2026-12-28 the run failed with `InvalidQueriesMetadata`, which lists the characters. Umlauts, spaces, round brackets, `%`, `&` and `-` ran |
| `parametric` | Fabric accepted it as true, and dropped it, when `computeEngineSettings` was left out. On 2026-12-28 it was kept with the object, also when that was empty. A run with values for a dataflow without it failed with `ParametersNotSupported` |
| A parameter in the script | Not in the source. On 2026-12-28 parameters of nine types took the values given for a run. A parameter whose record had a `Description` was missing from the parameter list |
| Running a mapping data flow | Not in the source. On 2026-12-28 six of six runs of a dataflow with an `.mdf` file completed and wrote no table |
| `on_update` of the whole definition | Not in the source. On 2026-12-28 a run right after an update used the new definition when `executeOption` was left out or `ApplyChangesIfNeeded`, and the one before with `SkipApplyChanges`. Seen for runs started with fabric/223 only |
| `definition.format` is left out | Fabric refused `JSON` on a create, an update and a read of the definition with `InvalidDefinitionFormat` |
| `on_update` of `queryMetadata.json` | Not in the source. Settings left out were cleared |
| `on_update` of the `.mdf` file | Not in the source. After an update without the file the definition could no longer be read, as in a create without it |

### Confirmed as the source states it

| Entry | Result |
| --- | --- |
| `queryMetadata.json` is required | A create and an update with only `mashup.pq` were refused |
| `mashup.pq` is required on a create | A create without it was accepted, but the definition could not be read, because the file is empty. An update with only `queryMetadata.json` kept the stored file: it was read back, and a run used it |
| `formatVersion` is `202502` | Left out, or `202501`, was refused |
| `name`, `queryId` and `queryName` are required | Each left out was refused |
| The other settings can be left out | A dataflow with only the required ones ran, and its query returned the rows |
| The optional settings | A dataflow with all of them, except a gateway and a connection, ran, and Fabric returned those that differ from the default. Text for `allowFastCopy` was refused |
| `documentLocale` is a language code | Another text was accepted, and the run failed because the culture is not supported |
| `gatewayObjectId` is a gateway's ID | An unknown ID was accepted, and the run failed with `ModelBuilderEvaluationGatewayNotFoundErrorCode` |

### Also seen, not in the entry

- The key of an entry in `queriesMetadata` had no effect: with another key and the right `queryName` the dataflow ran, and the query returned the rows.
- No limit of `maxConcurrency` was found: 0 and 100000 were stored, and the dataflow ran.
- Query groups are not checked: a `queryGroupId` without `queryGroups`, and a `parentId` of a group that does not exist, were accepted, and the dataflow ran. A group inside another was stored and ran too.
- A query with `loadEnabled` false, and one with `isHidden` true, could still be read by a query of the dataflow.
- A query group was accepted without an `id` and without a `name`.
- `dataflow-content.json`, the part on the public APIs page, was accepted, and Fabric turned it into `queryMetadata.json` and `mashup.pq`. In the form tested, without query metadata, its run failed with `InvalidQueriesMetadata`.
- A part with another name was refused.

### Not tested

- A connection through a gateway without `path` and `kind`. Only cloud connections were used.
- That a mapping data flow runs. Fabric does not check the file: without `name`, `properties`, `type`, `typeProperties` or `scriptLines`, or with another `type`, it was stored. The run completed even without `properties`, so a completed run says nothing about it. What is required in the file is the source's word. It was not run with connections for a source and a sink.
- Whether the flow runs without `sources`, `sinks` and `transformations`, or with names that differ from those in `scriptLines`, and `connection` in `externalReferences`, for the same reason. Fabric stored a file without the three lists, and one with another source name.
- How a file is written as a destination. It needs the definition of a dataflow made for it in the portal.
- Whether `Manual` keeps columns of the types time, duration, datetimezone and binary in a warehouse.
- A working gateway. With an existing one the update was accepted, and the run failed because the gateway could not be reached.
- What `skipAutomaticTypeAndHeaderDetection` changes, which needs the editor in the portal. It was stored, and the dataflow ran with it.
- What `isHidden` and `loadEnabled` change in the portal.

## Decisions

- `.platform` is left out. No create or update needed it.
- `dataflow-content.json` is left out: Fabric returns the two parts of the entry instead.
- `mashup.pq` and the content of `scriptLines` are not described: the client designs them. The rules that tie `mashup.pq` to the other files stand on the parts they concern, and its note gives the forms that Fabric prescribes.
- `skipAutomaticTypeAndHeaderDetection` is left out: nothing failed without it, and its effect was not seen.
- `path` and `kind` are left out: no source or destination tested needed them, and a wrong value can make a right connection fail.
- How a table is reached and written is in the note of `mashup.pq`: Fabric prescribes the form, a wrong one can complete without writing, and Microsoft's pages lack the `Manual` record and the step of a schema.
- The staging attribute is left out: `loadEnabled` stages a query without it, and another word in it failed with no cause.
- The members of `sinks` are those of `sources` and are not written out again.
- `mashup.pq` is marked `required_on` create: an update keeps the stored file when it is left out.
