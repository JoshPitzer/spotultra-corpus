# Item definition 8: data-pipeline

## Source

- [DataPipeline definition](https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/datapipeline-definition): the parts, the members of the pipeline file, the activity types and their settings.
- [Nested activities](https://learn.microsoft.com/en-us/azure/data-factory/concepts-nested-activities) of Azure Data Factory: which containers may stand in another.
- [Variable library integration with pipelines](https://learn.microsoft.com/fabric/data-factory/variable-library-integration-with-data-pipelines): that a pipeline declares the library variables it reads, the type names it shows for them, and that a reference is read by its properties.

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
| `libraryVariables` | The definition article leaves it out, and the integration page shows only the portal steps. Runs on 2026-12-27 and 2026-12-28 read variables of all eight types, and the values followed a switch of the active value set. A create without `type`, `libraryName` or `variableName` was refused. An expression that named an undeclared one was saved, and the run failed without naming the cause. With the name of no library or of no variable, the pipeline was saved and the run was refused. So was one declared as `a-b` and read by that name; the same variable declared as `dash` was read. An update without the member removed it |
| `type` in `libraryVariables` is the library's type | The integration page gives `Bool`, `Int`, and `String` for a DateTime or Guid, and says that Number is not supported. Those names worked, and `Float` read a Number. The library's own names, `Boolean`, `Integer`, `DateTime`, `Guid` and `Number`, gave the same values. An invented type was saved and a String was still read, so the list is not closed |
| Only the Expression object works in some settings | Text was refused in each setting the note names. An object without its `type` was saved and the run was refused; one without `value` was refused. Elsewhere, text that starts with `@` and the object gave the same result (`SetVariable` and `Fail`) |
| `pipeline.referenceName` is an ID | The source calls it a name. The name was refused as an invalid reference, and the ID ran. The ID of a pipeline in another workspace was refused in the same way |
| `name` is unique in the whole pipeline | Not in the source. Two activities with one name on the same level were saved and the run was refused. So was one name used outside an `IfCondition` and in both its branches |
| `Completed` stands alone | Not in the source. With `Succeeded`, and with all three others, it was saved and the run was refused. Alone it ran, and so did `Failed` alone and `Succeeded`, `Failed` and `Skipped` together |
| `state` is `Inactive` | The source's list has `InActive` and its text `Inactive`. Both work: the activity did not run, and the run reported it as `Inactive`. `Disabled` was saved and the run was refused |
| `timeout` | The source gives no format. On a notebook activity, `0.00:02:00` ended a longer notebook after two minutes, and an ISO 8601 duration was saved and the run was refused. `12:00:00` and a number ran, but the notebook ended at once, so what they mean is not known |
| `policy` is not required | The source requires it for `ExecutePipeline` and `AzureMLExecutePipeline`. A run of the first without it completed the call. The second was saved as far as the check of its connection without it |
| `policy` on other types | The source limits it. `SetVariable`, `AppendVariable`, `IfCondition`, `ForEach`, `Filter`, `Until`, `Switch` and `Fail` ran with `timeout` and `retry`. Whether they honour it was not seen. `Wait` did not: it accepted an interval of 29 and an ISO 8601 timeout, and completed |
| `InvokeCopyJob` needs `externalReferences` | Not in the source. With a real copy job and without the member it was saved, and the run failed because the connection was missing |
| `Script`, `KustoQueryLanguage` and `SqlServerStoredProcedure` need a connection | The source marks it as optional or leaves it out. Runs without it failed because the linked service was missing. With an Azure SQL connection in `externalReferences`, `Script` reached the database, which answered that the queried table does not exist |
| Copy, Lookup, GetMetadata and Delete take the connection in `datasetSettings` | An invented connection was refused there (for Copy, in its source) and accepted on the activity (for Lookup, read back as stored). With an Azure SQL connection there, `Lookup` reached the database and got the same answer as `Script` |
| Some refused updates replace the content | Read back from a known content, one update each. Replaced: an invented connection (`Script`, `KustoQueryLanguage`, `SqlServerStoredProcedure`, `Lookup`, `PBISemanticModelRefresh`), an invented semantic model, and an invented copy job, with and without a connection. Not replaced: a missing `name`, a missing setting, text in place of the Expression object, an interval under the limit, and an invalid reference in `ExecutePipeline`. Refused creates (an invented connection, text in place of the object) left no item |
| `AzureHDInsight` needs `externalReferences` | The source marks it as optional. Fabric refused the activity without it |
| `SparkJobDefinition` is not in the entry | The source lists it. Fabric saved it, and every run was refused, also with a complete Spark job definition in the same workspace. The job never started. An invented type gave the same result |
| Containers in containers | The source names no limit. One pipeline and one run for each pair: `IfCondition` and `Switch` in `ForEach` ran, with the activity inside them. `ForEach` in `IfCondition`, `ForEach` in `ForEach`, `IfCondition` in `IfCondition` and `Until` in `ForEach` were saved and the run was refused. This is the rule of Azure Data Factory |
| `definition.format` | `JSON` was refused on create, update and read with `InvalidDefinitionFormat` |

### Confirmed as the source states it

| Entry | Result |
| --- | --- |
| A create with one activity that has only `name`, `type` and `typeProperties` | Stored as sent, and the run completed |
| `pipeline-content.json` | An empty list of parts, and `.platform` alone, were refused. Under another name the content was accepted and stored as `pipeline-content.json` |
| `name`, `type`, `typeProperties` | Without `name` the file was refused. Without `type` it was saved and the run was refused. Without `typeProperties` a `Wait` was refused for its missing setting |
| `type` | An invented type was saved and the run was refused. `wait` in lower case ran |
| Types that did their work in a run | `Wait`, `Fail`, `SetVariable`, `AppendVariable`, `IfCondition`, `Switch`, `ForEach`, `Until`, `Filter`, `ExecutePipeline`, `TridentNotebook`, `Lookup`, `GetMetadata`, `Copy`, `WebActivity`. `Lookup`, `GetMetadata` and `Copy` read or wrote a lakehouse table without a connection, in the form the entry shows. `WebActivity` read a file with a relative address and a connection |
| Types whose activity started and then failed for want of a connection, a data set or a real item | `InvokeCopyJob`, `PBISemanticModelRefresh`, `Script`, `KustoQueryLanguage`, `SqlServerStoredProcedure`, `Delete`, `RefreshDataFlow` |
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

- Containers inside `Until` and inside `Switch`, and `Switch` inside `IfCondition`: one run for each pair. The entry's rule for them rests on the Azure Data Factory page, which matched every pair that was run.
- `Lookup` and `Script` with a connection returned no rows, because the one query that could be used named a table that is not there. This needs a connection to a database with a known table.
- `AzureHDInsight`, `ExecuteSSISPackage`, `AzureMLExecutePipeline`, `DataLakeAnalyticsScope`, `DatabricksNotebook`, `AzureFunction`, `Custom`, `WebHook`, `Office365Email`, `Email`, `MicrosoftTeams` and `Teams` in a run: each needs a connection to its service and permission to use it, and the last five send something. Saving did not show that Fabric knows `ExecuteSSISPackage`, `AzureFunction` and `Email`, nor whether `AzureFunction` and `Email` need their connection. These rest on the source.
- `InvokeCopyJob`, `InvokePipeline` and `PBISemanticModelRefresh` doing their work: each needs a connection of its own kind. That `InvokePipeline` takes another workspace rests on its `workspaceId` in the source.
- `linkedService` in place of a connection for an activity other than those on a lakehouse.
- `libraryVariables` that name a variable library in another workspace. This needs a second workspace.

## Decisions

- `.platform` is left out. No create or update needed it.
- `InvokePipeline` is in the entry, although the source marks it as deprecated in favour of `ExecutePipeline`, because `ExecutePipeline` cannot call a pipeline in another workspace.
- Most settings of each type are left out. The client designs the activities, and the source lists the settings. The entry holds what all activities share, the points where the source misleads, and the forms that ran for a notebook, a script, a web request and a lakehouse table: the plan does not show them otherwise. `Wait` and `SetVariable` need no help.
- `staging`, `linkedService` and `connectionSettings`, which the source puts beside `typeProperties` for a few types, are left out for the same reason.
- `values` of `state` has `Inactive`, not `InActive`: it is the form the service reports.
- `description`, `onInactiveMarkAs` and `linkedService` as another way to give a connection are left out: a first pipeline works without them. An inactive activity counts as succeeded.
- The note on `externalReferences` names the types that act inside Fabric. The others follow from calling another service.
- `type` has the types of the source's list. A newer activity may be missing from it.
- That `timeout` and `retry` can be expressions is left out, since a plain value is enough. So are the defaults.
- No `definition.format` is given. Every create and update worked without it.
