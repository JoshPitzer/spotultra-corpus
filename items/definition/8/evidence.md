# Item definition 8: data-pipeline

## Source

- [DataPipeline definition](https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/datapipeline-definition): the parts, the members of the pipeline file, the activity types and their settings.
- [Nested activities](https://learn.microsoft.com/en-us/azure/data-factory/concepts-nested-activities) of Azure Data Factory: which containers may stand in another.

## Service behaviour

Tested on 2026-12-23, 2026-12-24, 2026-12-25, 2026-12-27 and 2026-12-28 (UTC) in a development tenant, with creates, updates and runs of pipelines that differed in one setting. A Fail activity put computed values in the run's error, so a result shows what a run did and not only how it ended. On 2026-12-25 each activity's result was read with the [request that lists a run's activities](https://learn.microsoft.com/fabric/data-factory/pipeline-rest-api-capabilities#query-activity-runs).

Saving checks little. Many mistakes were saved with success, and the run was then refused as a bad request that names no cause. "The run was refused" below means this.

### Where the service differs from Microsoft's pages, or says more

Keep these as they are when the source is read again. Change one only on a new test.

| Entry | Result |
| --- | --- |
| `properties` is required | The source does not say. Without it, Fabric refused the file |
| `activities` is required | The source marks it as not required. A create without a definition, and an update without the member, were accepted. The pipeline created without a definition held no activities, and its run was refused |
| `variables` | Not in the source. A run that set an undeclared variable was refused. `String`, `Integer`, `Boolean`, `Array` and `Object` worked, and so did `string` in lower case, unused. `Float` and `Bool` were saved and the run was refused. A variable without `type` was refused |
| `parameters` | Not in the source. The types in the note worked with a default (`secureString` was declared and not read), and a child pipeline received a value from its parent. `Number` also worked, and an invented type did no harm while unused, so the list is not closed. Without a default or a value the parameter was empty. A parameter without `type` was refused |
| Only the Expression object works in some settings | Text was refused in each setting the note names. An object without its `type` was saved and the run was refused; one without `value` was refused. Elsewhere, text that starts with `@` and the object gave the same result (`SetVariable` and `Fail`) |
| `pipeline.referenceName` is an ID | The source calls it a name. The name was refused as an invalid reference, and the ID ran. The ID of a pipeline in another workspace was refused in the same way |
| No `?` in a `name` | Not in the source. An `IfCondition` and a `Wait` whose names ended in `?` were saved and the runs were refused. The `Wait` ran under the same name without it, and the `IfCondition` under another name. Other characters were not tried |
| `name` is unique in the whole pipeline | Not in the source. Two activities with one name on the same level were saved and the run was refused. So was one name used outside an `IfCondition` and in both its branches |
| The activities that no other waits for decide the run | Not in the source. In two runs a copy failed and the one last activity succeeded: both were `Completed`, also the one in which the failure left an activity in between skipped. In a third, a handler of the failure succeeded and two activities that no other waited for were skipped: it was `Failed`. With a `Fail` after the handler the run was `Failed` |
| `Completed` stands alone | Not in the source. With `Succeeded`, and with all three others, it was saved and the run was refused. Alone it ran, and so did `Failed` alone and `Succeeded`, `Failed` and `Skipped` together |
| `state` is `Inactive` | The source's list has `InActive` and its text `Inactive`. Both work: the activity did not run, and the run reported it as `Inactive`. `Disabled` was saved and the run was refused |
| `Inactive` before the connection exists | Not in the source. Activities that were refused without a connection while active were saved with `Inactive` |
| `timeout` | The source gives no format. On a notebook activity, `0.00:02:00` ended a longer notebook after two minutes, and an ISO 8601 duration was saved and the run was refused. `12:00:00` and a number ran, but the notebook ended at once, so what they mean is not known |
| `policy` is not required | The source requires it for `ExecutePipeline` and `AzureMLExecutePipeline`. A run of the first without it completed the call. The second was saved as far as the check of its connection without it |
| `policy` on other types | The source limits it. `SetVariable`, `AppendVariable`, `IfCondition`, `ForEach`, `Filter`, `Until`, `Switch` and `Fail` ran with `timeout` and `retry`. `IfCondition` did not repeat with a `retry` of 2, and `ExecutePipeline` was still running 11 minutes into a `timeout` of 30 seconds, twice. In an `Until` with a `timeout` of one minute it ran for 21. Started with `waitOnCompletion` false, with an `Until` that looked for the row the called pipeline writes at its end, the run ended after 87 seconds. That run ended at 04:04:55 UTC, and the called run went on and wrote its row by 04:24. Cancelling it by its ID was answered with 404. So was a second called run, both when cancelled (fabric/369) and when read (fabric/368), and it ran to its end. `Lookup` and `Script` repeated as told. The others were not tried. `Wait` did not: it accepted an interval of 29 and an ISO 8601 timeout, and completed |
| `InvokeCopyJob` needs `externalReferences` | Not in the source. With a real copy job and without the member it was saved, and the run failed because the connection was missing |
| `Script`, `KustoQueryLanguage` and `SqlServerStoredProcedure` need a connection outside Fabric | The source marks it as optional or leaves it out. Runs with neither it nor `linkedService` failed because the linked service was missing. With an Azure SQL connection in `externalReferences` and `database`, `Script` read the number of tables there |
| In Fabric they take `linkedService` | The source lists it as optional for `SqlServerStoredProcedure` and `KustoQueryLanguage`, without its form, and not for `Script`, whose `database` it marks as required. With it, and with neither a connection nor `database` in `typeProperties`, `Script` and `SqlServerStoredProcedure` ran in a warehouse and `KustoQueryLanguage` in a KQL database. With a connection in `externalReferences`, in its place or beside it, every run on a warehouse failed. A KQL database without `database` in its `linkedService` was refused. Whether all of `workspaceId`, `artifactId` and `endpoint` are needed was not tried |
| `command` of `KustoQueryLanguage` | The source calls it a control command. `.show tables`, `.create table` and `.set-or-replace` with a query behind it ran. A query alone failed, twice, because it does not start with a dot |
| Copy, Lookup, GetMetadata and Delete take the connection in `datasetSettings` | An invented connection was refused there (for Copy, in its source) and accepted on the activity (for Lookup, read back as stored). With an Azure SQL connection there, `Lookup` read the same number as `Script` |
| Some refused updates replace the content | Read back from a known content, one update each. Replaced: an invented connection (`Script`, `KustoQueryLanguage`, `SqlServerStoredProcedure`, `Lookup`, `PBISemanticModelRefresh`), an invented semantic model, and an invented copy job, with and without a connection. Not replaced: a missing `name`, a missing setting, text in place of the Expression object, an interval under the limit, and an invalid reference in `ExecutePipeline`. Refused creates (an invented connection, text in place of the object) left no item |
| `AzureHDInsight` needs `externalReferences` | The source marks it as optional. Fabric refused the activity without it |
| `SparkJobDefinition` is not in the entry | The source lists it. Fabric saved it, and every run was refused, also with a complete Spark job definition in the same workspace. The job never started. Nor did it with a connection of the type `SparkJobDefinition`. An invented type gave the same result |
| Containers in containers | The source names no limit, and Azure Data Factory does not let `IfCondition` and `Switch` hold each other. One pipeline for each of the 16 pairs: `IfCondition` and `Switch` ran in `ForEach` and in `Until`, `Switch` ran in `IfCondition`, and `IfCondition` in `Switch`, these last two twice. The other ten were saved and the run was refused. `Switch` in `IfCondition` in `ForEach` ran too |
| Calls of other items with a `WorkspaceIdentity` connection | Not in the source. `InvokePipeline` and `InvokeCopyJob`, with `FabricDataPipelines` and `CopyJob`, started the called item each time, which then failed because no user token could be had, two of two each. `PBISemanticModelRefresh` with `PowerBIDatasets` was refused as unauthorized, two of two. With `operationType` `RefreshDataset`, as in Microsoft's example, that connection type itself was refused; with `SemanticModelRefresh` it was accepted |
| `translator` from a lakehouse table to a lakehouse table | The source marks it and `typeConversion` as optional. Without it every copy of a table with decimals completed, and SQL could not read the decimals. With `typeConversion` true the copy was equal to the original |
| `schema` of a lakehouse table | Not in the source. In a lakehouse with schemas it worked in a source, in a sink, in `Lookup` and in `GetMetadata`. With the schema written into `table`, `Lookup` failed. Without it `Lookup` failed, and `GetMetadata` said that the table does not exist |
| A warehouse table in `Copy` | Not in the source. `DataWarehouseTable` with `schema`, `table` and `linkedService` worked as a source and as a sink, without a connection |
| `enableStaging` to a warehouse | The source marks it as optional. With true, a lakehouse table arrived whole, decimals and dates included, and so did a text file. Without it both copies failed |
| Rows already in the target | Not in the source. `DataWarehouseSink` added its rows at each run, and with a `preCopyScript` that empties the table it replaced them. `LakehouseTableSink` added with `Append` and replaced with `OverwriteSchema`. Without `tableActionOption` it was not tried |
| A missing warehouse table | Not in the source. The copy failed, also with `tableOption` `autoCreate`, once from a lakehouse table and once from a text file. In one earlier run that option had made a table from a text file; the difference was not looked for. The guarded script in the entry ran, on a missing table and on one with rows |
| A lakehouse file in `Copy` and `Delete` | Not in the source. The forms in the entry ran without `formatSettings` and `quoteChar`: a text file into a table, a table into a text file, and all files of a folder copied as `Binary` and then deleted, which left the empty folder. A folder with sub-folders was not tried |
| `escapeChar` of `DelimitedText` | Not in the source. Without it Fabric writes and expects a backslash before a quote: it read its own file back, SQL could not read that file, and a file with doubled quotes failed. With `"` it wrote and read doubled quotes |
| Column types for a text file | Not in the source. With the types on the source of `mappings` and `typeConversion` true, a new lakehouse table and an existing warehouse table had them and the values were right. A text column needed no type. `precision` and `scale` set the size of a decimal, which is (38,18) without them. With the types on the sink only, every column of a new table was text and a typed warehouse table failed. Without `typeConversion` the new table had the types and SQL could not read its values, and the copy into a warehouse table failed. Every column was mapped in each test, and each new lakehouse table was made with `OverwriteSchema` |
| A text file added to a lakehouse table that has types | With `Append` and without `typeConversion` the run completed and SQL could not read the table any more, its old rows included, three of three. With `typeConversion` true alone, the values took the types of the table |
| Dates in a text file that `Copy` writes | Not in the source. A `date` is written with a time. From a lakehouse table, `typeConversion` true wrote it without and put every value in quotes. From a warehouse table, and from the SQL endpoint of a lakehouse read as one, that needs `dateTimeFormat` as well. Then only text is in quotes, and the time of a `datetime2` column is lost without an error. A query as the source, with the date cast to text and no `translator`, wrote the date without a time, in quotes, and kept the times of the other column; `dateFormat` did nothing for a warehouse table |
| `encodingName` | Not in the source. Without it, and with `UTF-8`, the file starts with a byte-order mark. With `UTF-8 without BOM` it does not |
| A plain Python notebook stopped by `timeout` | Its own run is listed as `Completed`, three of three, although it did not finish |
| `pipeline().TriggerType` | `Manual` for a start by hand and `2` for a scheduled run, four of four |
| `definition.format` | `JSON` was refused on create, update and read with `InvalidDefinitionFormat` |

### Confirmed as the source states it

| Entry | Result |
| --- | --- |
| A create with one activity that has only `name`, `type` and `typeProperties` | Stored as sent, and the run completed |
| `pipeline-content.json` | An empty list of parts, and `.platform` alone, were refused. Under another name the content was accepted and stored as `pipeline-content.json` |
| `name`, `type`, `typeProperties` | Without `name` the file was refused. Without `type` it was saved and the run was refused. Without `typeProperties` a `Wait` was refused for its missing setting |
| `type` | An invented type was saved and the run was refused. `wait` in lower case ran |
| Types that did their work in a run | `Wait`, `Fail`, `SetVariable`, `AppendVariable`, `IfCondition`, `Switch`, `ForEach`, `Until`, `Filter`, `ExecutePipeline`, `TridentNotebook`, `RefreshDataFlow`, `Script`, `KustoQueryLanguage`, `SqlServerStoredProcedure`, `Delete`, `Lookup`, `GetMetadata`, `Copy`, `WebActivity`. `Lookup`, `GetMetadata` and `Copy` read or wrote a lakehouse table without a connection, in the form the entry shows. `RefreshDataFlow` had `notifyOption` as well. `WebActivity` read a file with a relative address and a connection |
| Types whose activity started and then failed for want of a connection, a data set or a real item | `InvokeCopyJob`, `PBISemanticModelRefresh` |
| Nested activities have the form of the others | Simple activities ran in `IfCondition`, `Switch`, `ForEach` and `Until` |
| `dependsOn` | Without `activity` or `dependencyConditions` it was refused. An unknown activity or condition was saved and the run was refused |
| `onInactiveMarkAs` | `Failed` failed the activity. After `Skipped`, an activity that waits for `Skipped` ran. Without the member, one that waits for `Succeeded` ran. `Succeeded` itself was accepted and the activity did not run. Another value was saved and the run was refused. It did nothing on an active activity |
| `retry` | A notebook that failed ran again once, after the interval. -1 was accepted and gave no retry |
| `retryIntervalInSeconds` | 29 and 86401 were refused on a notebook activity. `Wait` accepted both |
| `externalReferences` | Without `connection` it was refused. Without the member, `AzureMLExecutePipeline`, `DataLakeAnalyticsScope`, `DatabricksNotebook`, `Custom`, `Office365Email` and `MicrosoftTeams` were refused, and `PBISemanticModelRefresh`, `InvokePipeline` and `WebActivity` were saved and their runs failed because the connection was missing |
| Types known to Fabric, saved or refused and never run | The six just named and `AzureHDInsight`, by that refusal. `WebHook` and `Teams`, whose connection was checked. An invented type passed all of this |
| `secureInput`, `secureOutput` | The same `Lookup` ran with both and without. The list of activity runs hid the input and the output of the first and showed those of the second |
| The entry as a whole | A pipeline written from the entry alone, with the settings of each type from the source, and with parameters, variables, a loop, a condition, an inactive call of another pipeline and a whole policy, was accepted and read back as sent. It was not run |
| An update replaces everything | The description, variables, parameters, policy and state that it left out were gone |

### Not tested

- `AzureHDInsight`, `ExecuteSSISPackage`, `AzureMLExecutePipeline`, `DataLakeAnalyticsScope`, `DatabricksNotebook`, `AzureFunction`, `Custom`, `WebHook`, `Office365Email`, `Email`, `MicrosoftTeams` and `Teams` in a run: each needs a connection to its service and permission to use it, and the last five send something. Saving did not show that Fabric knows `ExecuteSSISPackage`, `AzureFunction` and `Email`, nor whether `AzureFunction` and `Email` need their connection. These rest on the source.
- `InvokeCopyJob`, `InvokePipeline` and `PBISemanticModelRefresh` doing their work: each needs a connection of its own kind with a user's sign-in. The settings of the refresh are left out until a run has proved them. That `InvokePipeline` takes another workspace rests on its `workspaceId` in the source.
- `linkedService` in place of a connection for items other than a lakehouse, a warehouse and a KQL database: each needs an item of its type.
- `externalReferences` beside the `linkedService` of a KQL database: this needs a connection to one.

## Decisions

- `.platform` is left out. No create or update needed it.
- `InvokePipeline` is in the entry, although the source marks it as deprecated in favour of `ExecutePipeline`, because `ExecutePipeline` cannot call a pipeline in another workspace.
- Most settings of each type are left out. The client designs the activities, and the source lists the settings. The entry holds what all activities share, the points where the source misleads, the members that hold nested activities, the expressions that read a value, and the forms of a notebook, a script, a stored procedure, a KQL command, a web request, a lakehouse table or file, a warehouse table and the calls of other items: the plan does not show them otherwise, and clients that had to find them guessed or looked them up. `Wait` and `SetVariable` need no help.
- `staging` and `connectionSettings`, which the source puts beside `typeProperties` for a few types, are left out for the same reason. `linkedService` is in the entry for the three types that need it in Fabric.
- `values` of `state` has `Inactive`, not `InActive`: it is the form the service reports.
- `description` and `onInactiveMarkAs` are left out: a first pipeline works without them. An inactive activity counts as succeeded.
- The note on `type` names `SparkJobDefinition`, although it is not among the values: clients found it in the source and spent runs on it. One still did when the note only said that its runs are refused, so it now says not to use it. One ran it even then, because a connection existed, so the note names the connection too.
- `TriggerType` and the end of a notebook that `timeout` stops are in the entry, because clients met them again and nothing else shows them.
- The note on `externalReferences` names the types that act inside Fabric. The others follow from calling another service.
- `type` has the types of the source's list. A newer activity may be missing from it.
- That `timeout` and `retry` can be expressions is left out, since a plain value is enough. So are the defaults.
- No `definition.format` is given. Every create and update worked without it.
