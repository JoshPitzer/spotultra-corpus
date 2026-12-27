# Item definition 37: sql-database

## Source

- [SQL database definition](https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/sql-database-definition): the two formats, their parts and which of them are required.
- [Target platform](https://learn.microsoft.com/en-us/sql/tools/sql-database-projects/concepts/target-platform): the `DSP` property of a project and its value for SQL database in Fabric.
- [Source control integration](https://learn.microsoft.com/en-us/fabric/database/sql/source-control): that the project Fabric writes excludes the shared queries.

## Service behaviour

Tested on 2026-12-23 and 2026-12-25 (UTC) in a development tenant. On the second day one create, sent as the entry describes it but with SDK 2.0.0, worked at the first try; 2.4.0 built on an update. All other tests of that day were updates of that database, each with one change. After the updates that Fabric reported as successful, a read of the definition or a SQL query showed what was there; one check often covered several updates, told apart by a view of their own. The first day gave only refusals.

### Where the service differs from Microsoft's pages, or says more

Keep these as they are when the source is read again. Change one only on a new test.

| Entry | Result |
| --- | --- |
| `Sdk` with `@Version` | The definition article names only the SDK. Without a version the SDK could not be resolved. 2.0.0 and 2.4.0 built. 1.0.0, the version in the target platform page's example, failed on both days because a file it imports was missing in Fabric |
| `DSP` is required, with one value | Not in the definition article. Without it the build failed for lack of a schema provider. The Azure SQL value was refused with `DeploymentError` as a platform that cannot be published to SQL database in Fabric |
| The same platform for a dacpac | Not in the definition article. A dacpac built for Azure SQL was refused with the same error |
| `Build` with `@Remove` for `.sharedqueries` | The article says that the folder is excluded. Fabric does not do it: without the exclusion the build failed with `SQL70001` on the shared query. Without shared queries a project with only `Sdk` and `DSP` worked, and that is the smallest one |
| `.sql` files in the root | The article shows only its own layout by schema and object type. Files in the root were built on the create and on updates, also beside one in `dbo/Views/`. A warehouse (item 40) ignores them |
| `CREATE SCHEMA` in a file | Without it a table in another schema was refused with `SQL71501`. With it both were created |
| `.sharedqueries/` has no `formats` | The article lists it only for `sqlproj`. Beside a dacpac it was saved too |
| An update keeps tables and views left out | The article says only that the needed changes are worked out. An empty table, a table with rows and several views stayed, with both formats |
| An update deletes shared queries left out | Not in the article. They were gone after an update without them, with both formats |
| An update must send what a sent object refers to | A view without the table it reads was refused with `SQL71501`, though the table was in the database |
| A column left out of a sent table | In an empty table it was dropped without a warning. In a table with rows the update was refused for possible data loss, and the column stayed |

### Confirmed as the source states it

| Entry | Result |
| --- | --- |
| Each format needs its main file | A `dacpac` create with only a project was refused with `SqlDbNative.ALM.MissingDacpacFile`. A `sqlproj` update without a project was refused with `SqlProjectBuildFailed` |
| Files of the other format | A `.sql` file in the root beside a dacpac was accepted and silently ignored. The `note` of the definition prevents it |
| The two formats | Another format was refused with `InvalidDefinitionFormat` |
| `sqldb.dacpac` | A dacpac built outside Fabric was deployed |

### Also seen, not in the entry

- The case of the format does not matter: `SqlProj` worked.
- The names of the main parts are free: `other.dacpac` and `other.sqlproj` worked, and `getDefinition` names both after the database.
- A definition read back as `sqlproj` and sent whole, `.platform` included, was accepted.
- A shared query in a sub-folder was saved without the sub-folder.
- `PostDeploy` in the project ran a script after the deployment. Its file was also removed from `Build`.
- On the first day, a create that failed in the build left a SQL analytics endpoint with its name and no database.

### Not tested

- A create with a dacpac. The dacpac was only sent on updates, to make one database do.
- A procedure or a function left out of an update. Only tables and views were tried.
- A column left out of a dacpac. It was left out only with `sqlproj`.

## Decisions

- `.platform` is left out. The source marks it as not required in both formats, and the create did not need it.
- The scripts and the dacpac are listed and not described: the client designs them.
- The path of the `.sql` files shows the root and the `note` allows folders, because the format has no way to make a folder in a path optional.
- The project file is given as text in the note, because it is one fixed text of three elements. Its SDK version is one that worked. The lowest one that does was not looked for.
- The format an operation uses when none is given is in its own value source (`if_omitted`), not here.
