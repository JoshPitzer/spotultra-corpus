# Item definition 7: data-build-tool-job

## Source

- [DataBuildToolJob item definition](https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/dbtjob-definition): the content part, its members and the values of `operation`. Its part name and its connection settings are wrong (below).
- [Create Data Build Tool Job](https://learn.microsoft.com/en-us/rest/api/fabric/databuildtooljob/items/create-data-build-tool-job): read for the part name. It has a third name, also wrong.
- [Configure a dbt job](https://learn.microsoft.com/en-us/fabric/data-factory/dbt-job-configure): the adapters and the schema setting. It gives no JSON values.
- [Sample dbt job](https://github.com/microsoft/fabric-cicd/blob/main/sample/workspace/SampleDataBuildToolJob.DataBuildToolJob/dbt-content.json) in Microsoft's fabric-cicd: the form of `connectionSettings` that works. Three public repositories gave leads only, and what was tested is below: a [deployment script](https://github.com/rebremer/azure-miscellaneous-scripts/blob/main/Fabric/dbt/deployment.py) for the `Code/` parts, and exported jobs for the [`Lakehouse` profile](https://github.com/aboerger/getting-started-with-dbt/blob/main/workspace/DBT_Jaffle_Shop_LH.DataBuildToolJob/dbt-content.json) and the [`GitHub` project](https://github.com/ryoma-nagata/fabric-dbt-demo/blob/main/workspace/dbtJob_Git.DataBuildToolJob/dbt-content.json).

## Service behaviour

Tested on 2026-12-23, 2026-12-24 and 2026-12-25 (UTC) in a development tenant, with creates, updates and runs of dbt jobs that differed in one setting or part, against a warehouse, a lakehouse with schemas and one without. Each result is what Fabric answered or stored, or how the run ended and which tables it made.

### Where the service differs from Microsoft's pages, or says more

Keep these as they are when the source is read again. Change one only on a new test.

| Entry | Result |
| --- | --- |
| The part is `dbt-content.json` | The article names `dbtjob-content.json` and the create page `DataBuildToolJobV1.json`. Fabric refused both with `UnknownError`, as it refuses any definition without `dbt-content.json`, and returns `dbt-content.json` when read back |
| `connectionSettings` holds `name` and `properties`, and `properties` holds `type` and `typeProperties` | The article puts `type` beside `properties` and the IDs directly in `properties`. Fabric accepted and stored that form, but every run failed because the datasource type was invalid, also with `endpoint` added. The entry's form ran |
| `endPoint` is needed for a warehouse | The article spells it `endpoint` and marks it as not required. Without it the create succeeded and the run failed on the profile's credentials. A `Lakehouse` profile ran without it |
| `name` is required and is the item's own name | Not in the article. Without it, or with another name, a warehouse run failed because the database was not found. A `Lakehouse` profile without it failed on the schema's name. A `Lakehouse` project ran without it |
| `database` is not used for a warehouse | With a wrong `name` and the right `database`, the run failed in the same way |
| `Code/` parts | The article does not mention them. Fabric stored them, returned them and ran them for a `OneLake` project. Without them the run failed because the project could not be downloaded. A part outside `Code/` was accepted and silently dropped |
| `folderPath` is needed for `OneLake` and `Lakehouse` | The article marks it as not required. With the project at the root of `Code/`, the run failed both without `folderPath` and with `.`. With it at the root of a lakehouse's `Files`, the run failed without `folderPath` and made its table with `.` |
| `schema` depends on the lakehouse | The article marks it as not required. For a lakehouse without schemas, the run failed with a `schema` and made its table without one. For a lakehouse with schemas, the run failed without a `schema`, and the error asked for one |
| `connectionSettings` for a lakehouse | The article marks it as not required. A create of a `Lakehouse` profile without it was accepted and the run failed |
| `workspaceId` | The article marks it as required. A `Lakehouse` profile without it was refused with `RequestValidationFailed`. A `DataWarehouse` profile ran without it, also with the warehouse in another workspace |
| `connectionSettings` can be left out of a `OneLake` project | The article marks it as required. A project without it ran |
| `projectType` also takes `GitHub` and `AzureDevOps` | The article lists only `OneLake` and `Lakehouse`. Fabric accepted both on create and stored `branch` and `externalReferences` for both, while it dropped an unknown member. It refused an invented value |
| `profileType` | The article gives no list. Fabric accepted `DataWarehouse`, `Lakehouse`, `PostgreSql`, `Snowflake` and `SqlServer`, and refused `Warehouse`, `FabricLakehouse`, `AzureSqlDatabase` and `AzureSql` |
| The connection of a `SqlServer` profile does not sign in with OAuth2 | The definition article does not say. A `compile` run with an OAuth2 connection to an Azure SQL database failed because dbt does not support that authentication for a SQL Server connection. The configuration page lists basic and service principal for Azure SQL Database; neither was tested |
| `database` is needed for `Snowflake` | Without it the create was refused with `RequestValidationFailed` |
| A comma in `select` | The article calls it a list separated by commas. Two models separated by a comma selected nothing, and the run still completed. Separated by a space, both ran. The text goes to dbt unchanged, and `tag:` selected by tag |
| `project` and `profile` are required | The article does not say. A create without either was accepted and the run failed |
| An update keeps `project`, `profile` or `command` when it is left out | Each stayed as stored. One that was sent replaced the stored one: a `schema` left out of `profile`, `arguments` left out of `command`, and `branch`, `folderPath` and `externalReferences` left out of a `GitHub` `project` were cleared. A `project` with only `branch` was refused with `UnknownError` |
| An update deletes `Code/` files not sent | After an update with only `dbt-content.json`, the read back had no `Code/` parts and the next run failed |

### Confirmed as the source states it

| Entry | Result |
| --- | --- |
| `projectType`, `profileType` and `artifactId` are required | A create without any one of them was refused |
| `type` in `connectionSettings` is required | Without it, or with an invented value, the create succeeded and the run failed |
| `connectionSettings` for a warehouse | A create of a `DataWarehouse` profile without it was refused |
| `Lakehouse` project | It ran from a folder under the lakehouse's `Files`, with and without `rootFolder`. Without `connectionSettings` the create succeeded and the run failed |
| `Lakehouse` profile | The run made its table in the lakehouse, with and without schemas |
| `operation` | Runs completed with all seven values. `run`, `build`, `seed` and `snapshot` made their tables; the output of `compile`, `test` and `show` was not read. `docs` and an invented value were refused. `show` failed without `select` and completed with it |
| `command`, `operation` and a warehouse's `schema` can be left out | Without `command` or `operation` the job built its models. Without `schema` the tables went to `dbo` |
| `connection` is required in `externalReferences` | An update with an empty `externalReferences` was refused with `RequestValidationFailed`, for a `GitHub` project and a `PostgreSql` profile |
| Another workspace | A warehouse, a lakehouse and a `Lakehouse` project in another workspace than the job's each worked |
| `arguments` | `select`, `exclude`, `fullRefresh`, `failFast` and `threads` all appeared in the dbt command of the run. `select` and `threads` placed directly in `command` did not limit the run: both models ran |
| `selectorName` | The run completed and rebuilt only the model the selector names |

A part with an empty file was refused with `InvalidPayloadSize`. A file without an extension was accepted.

### Not tested

- Runs with a `PostgreSql` or `Snowflake` profile. Each needs such a database and a Fabric connection to it. Creates used a made-up connection ID, and Fabric did not check it.
- A completed run with a `SqlServer` profile, and so whether `externalReferences` is enough for it and whether it needs `database`. It needs a connection to an Azure SQL database with basic or service principal sign-in; the one available signs in with OAuth2.
- Runs of a `GitHub` or `AzureDevOps` project, and whether they need `branch`, `folderPath` and `externalReferences`. They need a repository with a dbt project and a Fabric connection to it. A create of a `GitHub` project without `externalReferences` was accepted.

## Decisions

- `.platform` is left out. The article marks it as not required, and no create or update needed it.
- No `formats`: the contracts of the create and the update take no `definition.format`. The create page sends `DataBuildToolJobV1`; `fabric/198/evidence.md` records that Fabric refuses it.
- `projectType` and `profileType` have no `values`: Fabric names no list when it refuses one, so the list may be longer.
- `SqlServer` is named as Azure SQL Database: Microsoft's list of adapters has that one besides the four others, and the run took the Azure SQL connection as its connection type.
- `rootFolder` is left out: a `Lakehouse` project ran the same without it.
- The project's connection settings refer to the profile's, which have the same form.
- `Code/{file_name}` stands for every project file, sub-folders included. The dbt project is the client's own design and is not described.
- `project` and `profile` are marked `required_on` create: an update keeps the stored one when it is left out.
