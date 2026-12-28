# Item definition 1: spark-job-definition

## Source

- [Spark job definition](https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/spark-job-definition): the formats, their parts, the settings and what an update does.
- [spark-item-migration.md](https://github.com/microsoft/skills-for-fabric/blob/main/skills/synapse-migration/resources/spark-item-migration.md) in Microsoft's skills-for-fabric: the values of `language`.
- [Spark connector for Fabric Data Warehouse](https://learn.microsoft.com/fabric/data-engineering/spark-data-warehouse-connector): that the connector looks for a warehouse in the workspace of the attached lakehouse, the option that names another workspace, and the imports and the calls in Python.
- [Manage libraries in Fabric environments](https://learn.microsoft.com/fabric/data-engineering/environment-manage-library): that a Spark job definition uses the libraries of its environment, and the file types of a custom library, among them `.whl` and `.jar`.
- [Private Link support for the Spark connector](https://learn.microsoft.com/fabric/data-engineering/spark-data-warehouse-connector-private-link): the two values of `writeStrategy`, and that the connector picks the multi-threaded one by itself under Private Link.

## Service behaviour

Tested with creates, updates and runs of Spark job definitions that differed in one setting or part. Each result is what Fabric answered or stored, or how the run ended. Results with a date are from tests on 2026-12-27 and 2026-12-28 (UTC) in a development tenant.

### Where the service differs from Microsoft's pages, or says more

Keep these as they are when the source is read again. Change one only on a new test.

| Entry | Result |
| --- | --- |
| `language` is `Python`, `Scala/Java` or `R` | The source gives `Scala` as an example. Fabric refused `Scala` with `SparkJobDefinitionInvalid` and named these three values |
| `executableFile` ends in `.py`, `.jar` or `.R` | Microsoft's [page on the V2 format](https://learn.microsoft.com/fabric/data-engineering/spark-job-definition-api-v2) also names `.scala`. Fabric refused a `.scala` file and named these three extensions |
| `defaultLakehouseArtifactId` is needed to run | The source marks it as not required, and a create without it is accepted. The run then failed with `SparkJobDefinitionInvalid`, which says it is required for job execution |
| `additionalLakehouseIds` leaves out the default lakehouse | Not in the source. Fabric refused it with `SparkJobDefinitionPropertiesDefaultLakehouseCannotBeAdditionalLakehouse` |
| A plain file name needs `SparkJobDefinitionV2` | With `SparkJobDefinitionV1` the create succeeded and nothing was uploaded. The run failed because the path was not absolute |
| `retryPolicy` is an object | The source describes it both as an object and as text holding JSON. Fabric refused the text |
| `policyType` is not in the entry | The source marks it as required. Fabric accepted a policy without it and stored `SimpleRetry`, and refused another value. On 2026-12-28 `SimpleRetry` was also accepted when it was sent, so a definition that was read can go back unchanged |
| `policyProperties` is required | Fabric accepted a policy without it and stored no retry count, so the policy does nothing |
| `writeStrategy` is left out of `synapsesql` writes | The source recommends both values and mentions no rounding. With either, decimals in columns that contain nulls were rounded to whole numbers and the write reported success. Decimal columns without nulls were exact, and so was every value without `writeStrategy`. Compared in a notebook |
| `Constants.WorkspaceId` is set when the warehouse is not in the default lakehouse's workspace | The source says where the connector looks, for a notebook. A job whose default lakehouse was in another workspace failed on its first write with `SparkFabricTdsErrorFabricSparkTDSInternalError`, which does not name the cause. The same script with only the workspace ID added wrote every table |
| A failed Python script is started a second time within one attempt | Not in the source. On 2026-12-27 and 2026-12-28 all ten failed attempts whose script raised an error after Spark had started show two starts, about 30 seconds apart, with a retry policy and without one. Fabric showed one attempt each. With an attached and published environment that sets `spark.yarn.maxAppAttempts` to `"1"` under `spark_conf`, a failed run had started its script once. That was one run. R and `.jar` jobs were not tried |
| `commandLineArguments` is split at every space | The spec copy of `fabric/610` says that a space separates the arguments, and nothing on quotes. On 2026-12-28 a script wrote down what it received: values in double and in single quotes were split and kept their quotes, `""` arrived as two characters, and `two%20words` arrived unchanged. Several spaces counted as one, a backslash arrived unchanged, and 5,000 characters arrived whole. A run with `$` was refused with `SparkJobDefinitionInvalid`, whose message names the backtick too, and one with an escaped quote failed before the script started. Except for quotes in a definition, all this was sent as a setting of the run |
| A table of a lakehouse without schemas has no schema in its name | On 2026-12-28 a script that read `dbo.<table>`, the name the SQL analytics endpoint shows, failed. With the bare name it ran. The properties of such a lakehouse had no `defaultSchema` |
| `<schema>.<table>` where the default lakehouse has schemas | On 2026-12-28 a script read and wrote tables by this name. A bare name meant the schema `dbo`, and did not find a table of another schema |
| The full path of a table | On 2026-12-28, with a default lakehouse without schemas, a table in a schema of another lakehouse could not be reached by a name of two or three parts, and was written by its path. A lakehouse that was not in `additionalLakehouseIds` was written by its path too. With a default lakehouse that has schemas, a name of three parts read a table of another lakehouse; the entry gives the path, which works in both cases. These lakehouses were in the job's own workspace. A table of a lakehouse in another workspace was written, read and appended to by its path as well |
| Libraries have the extension of the language | Not in the source. On 2026-12-28, for a Python job, `.zip`, `.txt`, `.whl`, `.json`, `.jar` and a name without an extension were refused with `SparkJobDefinitionPropertiesAdditionalLibraryUrisNotConsistentWithSelectedLanguage`, as a part or by path. So was a `.py` library of an R job, while one that ended in `.R` was accepted; no script used it. A `.jar` library of a `Scala/Java` job ran. A Python job read another file that lay in OneLake by its path. A `.whl` that was a custom library of the attached, published environment was imported by a Python job on the driver and on the executors. That a `.jar` for Python goes there too rests on Microsoft's page; no job ran with one |
| `pattern` also takes `.r` | On 2026-12-28 an R job whose file ended in `.r` ran |
| The file name at the end of a path | On 2026-12-27 a name with a space, or with `%20`, was refused with `SparkJobDefinitionInvalidExecutableOrLibFileName`, for the main file and for a library. A folder with a space was accepted |
| A path is read at each run | On 2026-12-28 a script and a library were changed in the lakehouse, and the next run used the new files without a change to the job |
| `mainClass` is needed for a `.jar` | The source marks it as not required. On 2026-12-28 a create without it was accepted, and the run was refused with `SparkJobDefinitionPropertiesJarMissingMainClass` |
| No member takes Spark properties or compute sizes | On 2026-12-27 and 2026-12-28 an unknown member was refused in both formats with `SparkJobDefinitionArtifactDefinitionPayloadPropertyNotFound`. A property and a package of an attached, published environment reached the script. So did compute sizes: with 4 cores and 28g in the environment the script saw these values for the driver and the executor, and without the environment 8 cores and 56g. In one run the environment had `executor_memory` `28g` and, under `spark_conf`, `spark.executor.memory` `8g` and `spark.sql.shuffle.partitions` `"200"`: the script saw 28g and 200. No other compute size was set under `spark_conf` |
| `intervalBetweenRetriesInSeconds` left out | Not in the source. On 2026-12-28 the second attempt was submitted in the second the first one ended, as with 0. A new attempt still waits a minute or two for its session |
| `.schedules` | Not in the source. On 2026-12-28 a definition read from a job with schedules held this part, in both formats. An update without it kept the schedules and their IDs. Sent back unchanged, it gave each schedule a new ID. An update that held one schedule replaced the two that were there, and the one, sent as on, was on. A create with two that were off made both, off. That a create makes one sent as on, on, was seen for a notebook ([definition 28](../28/evidence.md)). An update with `SparkJobDefinitionV1` took the part as well |
| A `synapsesql` read can change the order of the columns | Not in the source. On 2026-12-28 both tables that were read came in another order, with the same values under each name. Both had been made with `CREATE TABLE … AS SELECT`; one made with a plain `CREATE TABLE` was not read |

### Confirmed as the source states it

| Entry | Result |
| --- | --- |
| Settings can be left out | A job created with only `executableFile`, `language`, `defaultLakehouseArtifactId` and `additionalLibraryUris` ran. Fabric stored the others as `null` or an empty list |
| `Main/` and `Libs/` parts | The script ran and imported the library. A file name in `executableFile` without its part was refused with `NoMainFilePartProvided`, on create and on update |
| `file_name` | A name with a space was refused with `SparkJobDefinitionInvalidExecutableOrLibFileName`, and a `.jar` part with `UnsupportedFileExtension`. A create with a bracket in the name, and one with an accent, each failed in its long-running operation; `a~b..c.py` was accepted. Fabric accepted an ending in capitals and could not use the file: a job whose script ended in `.PY` failed, and a library that ended in `.PY` was not found by the import |
| `language` matches the extension | `Scala/Java` with a `.py` file was refused |
| `abfss://` paths | A script and a library ran from them, and so did a `.jar` with `Scala/Java` and `mainClass` |
| `R` | A `.R` script ran |
| `retryCount` | A job that failed on its first attempt was retried and completed. A policy without the count, or with 0, was refused. -1 was accepted. On 2026-12-28 a job with -1 was started again after each failure, 30 seconds later as set, until the run was cancelled, and another until its script worked |
| `intervalBetweenRetriesInSeconds` | On 2026-12-27, 0 and 86400 were accepted, and 86401, 172800 and -1 were refused |
| The imports for `synapsesql` | On 2026-12-28 every job that used `synapsesql` had the first import and read or wrote a warehouse. The second gave `Constants` |
| An environment is removed by `null` | On 2026-12-28 an update with `null`, and one without the member, left the job without an environment |
| An update replaces everything | Settings left out were cleared, the default lakehouse included, in both formats |
| `executableFile` left out of an update | With `SparkJobDefinitionV2` the stored file was deleted. With `SparkJobDefinitionV1` the stored files stayed |
| `additionalLibraryUris` on an update | With `SparkJobDefinitionV2`, leaving it out was refused with `AdditionalLibraryUrisNullOnUpdate`, a library left off the list was deleted, and `[]` removed all |

### Not tested

- A create with `.schedules` and `SparkJobDefinitionV1`.
- A `synapsesql` write under Private Link, where the connector picks the multi-threaded value by itself. It needs a tenant or workspace with Private Link.

## Decisions

- `.platform` is left out. The source says `SparkJobDefinitionV1` takes exactly one part, and its example has two. No create or update needed it.
- The format an operation uses when none is given is in its own value source (`if_omitted`), not here.
- The script is the client's and is not described. The exceptions are the notes on `synapsesql` and on the names and paths of tables: the loss of decimals and the changed order give no error, and the errors for a wrong name and for a warehouse in another workspace do not name the cause.
- `.schedules` is listed, because a client that reads a definition gets it and has to know whether to send it back.
- `pattern` holds the three extensions, because Fabric refuses every other one. `.jar` stays under `refused_extensions`: it is a valid name at the end of a path and refused as a part.
