# Item definition 1: spark-job-definition

## Source

- [Spark job definition](https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/spark-job-definition): the formats, their parts, the settings and what an update does.
- [spark-item-migration.md](https://github.com/microsoft/skills-for-fabric/blob/main/skills/synapse-migration/resources/spark-item-migration.md) in Microsoft's skills-for-fabric: the values of `language`.
- [Spark connector for Fabric Data Warehouse](https://learn.microsoft.com/fabric/data-engineering/spark-data-warehouse-connector): that the connector looks for a warehouse in the workspace of the attached lakehouse, and the option that names another workspace.
- [Private Link support for the Spark connector](https://learn.microsoft.com/fabric/data-engineering/spark-data-warehouse-connector-private-link): the two values of `writeStrategy`, and that the connector picks the multi-threaded one by itself under Private Link.

## Service behaviour

Tested with creates, updates and runs of Spark job definitions that differed in one setting or part. Each result is what Fabric answered or stored, or how the run ended.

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
| `policyType` is not in the entry | The source marks it as required. Fabric accepted a policy without it and stored `SimpleRetry`, and refused another value |
| `policyProperties` is required | Fabric accepted a policy without it and stored no retry count, so the policy does nothing |
| `writeStrategy` is left out of `synapsesql` writes | The source recommends both values and mentions no rounding. With either, decimals in columns that contain nulls were rounded to whole numbers and the write reported success. Decimal columns without nulls were exact, and so was every value without `writeStrategy`. Compared in a notebook |
| `Constants.WorkspaceId` is set when the warehouse is not in the default lakehouse's workspace | The source says where the connector looks, for a notebook. A job whose default lakehouse was in another workspace failed on its first write with `SparkFabricTdsErrorFabricSparkTDSInternalError`, which does not name the cause. The same script with only the workspace ID added wrote every table |

### Confirmed as the source states it

| Entry | Result |
| --- | --- |
| Settings can be left out | A job created with only `executableFile`, `language`, `defaultLakehouseArtifactId` and `additionalLibraryUris` ran. Fabric stored the others as `null` or an empty list |
| `Main/` and `Libs/` parts | The script ran and imported the library. A file name in `executableFile` without its part was refused with `NoMainFilePartProvided`, on create and on update |
| `file_name` | A name with a space was refused with `SparkJobDefinitionInvalidExecutableOrLibFileName`, and a `.jar` part with `UnsupportedFileExtension` |
| `language` matches the extension | `Scala/Java` with a `.py` file was refused |
| `abfss://` paths | A script and a library ran from them, and so did a `.jar` with `Scala/Java` and `mainClass` |
| `R` | A `.R` script ran |
| `retryCount` | A job that failed on its first attempt was retried and completed. A policy without the count, or with 0, was refused. -1 was accepted |
| An update replaces everything | Settings left out were cleared, the default lakehouse included, in both formats |
| `executableFile` left out of an update | With `SparkJobDefinitionV2` the stored file was deleted. With `SparkJobDefinitionV1` the stored files stayed |
| `additionalLibraryUris` on an update | With `SparkJobDefinitionV2`, leaving it out was refused with `AdditionalLibraryUrisNullOnUpdate`, a library left off the list was deleted, and `[]` removed all |

### Not tested

- A run with a `retryCount` of -1.
- The limits of `intervalBetweenRetriesInSeconds`. The source gives 0 to 86400; the entry leaves them out.
- A `synapsesql` write under Private Link, where the connector picks the multi-threaded value by itself. It needs a tenant or workspace with Private Link.

## Decisions

- `.platform` is left out. The source says `SparkJobDefinitionV1` takes exactly one part, and its example has two. No create or update needed it.
- The format an operation uses when none is given is in its own value source (`if_omitted`), not here.
- The script is the client's and is not described. The note on `synapsesql` is the exception: the loss of decimals gives no error, and the error for a warehouse in another workspace does not name the cause.
