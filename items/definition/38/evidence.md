# Item definition 38: user-data-function

## Source

- [User Data Function definition](https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/user-data-function-definition): the parts and the members of `definition.json`.
- [Fabric user data function programming model overview](https://learn.microsoft.com/en-us/fabric/data-engineering/user-data-functions/python-programming-model): the frame of the script, the data types, the names a script cannot use, the connection decorators, and the library version that pandas types need.
- [FabricLakehouseClient](https://learn.microsoft.com/en-us/python/api/fabric-user-data-functions/fabric.functions.fabriclakehouseclient?view=fabric-user-data-functions-python-latest): `connectToFiles()` and `connectToSql()`.
- [FabricSqlConnection](https://learn.microsoft.com/en-us/python/api/fabric-user-data-functions/fabric.functions.fabricsqlconnection?view=fabric-user-data-functions-python-latest): `connect()`, and that a lakehouse uses the other class.
- [Connect to data sources](https://learn.microsoft.com/en-us/fabric/data-engineering/user-data-functions/connect-to-data-sources): which data sources are supported.
- [Release notes of the library](https://learn.microsoft.com/en-us/python/api/fabric-user-data-functions/release-notes?view=fabric-user-data-functions-python-latest): the variables client came with version 1.0.38.
- [Schedule a user data function](https://learn.microsoft.com/en-us/fabric/data-engineering/user-data-functions/schedule-functions): the parameter `FunctionName` of a job.

## Service behaviour

Tested on 2026-12-24 and 2026-12-25 (UTC) in a development tenant, with creates and updates that differed in one member or part unless a row says otherwise. Functions were called from a notebook with `notebookutils.udf`, and run as `Execute` jobs. Each result is what Fabric answered or stored, what a function returned, or a file it wrote.

### Where the service differs from Microsoft's pages, or says more

Keep these as they are when the source is read again. Change one only on a new test.

| Entry | Result |
| --- | --- |
| `resources/functions.json` is not in the entry | The source marks it as required. With the full file, with `{}` and without the part, the create worked, Fabric stored the same definition, and the function had the same parameters and gave the same result. Every function below, those with a data source or a library included, was sent without it. Fabric never returned the file |
| Paths have forward slashes | The source writes backslashes. `resources\functions.json` was refused with `InvalidFilesPath`. `privateLibraries/` with a forward slash worked |
| `function_app.py` cannot be empty | The source allows an empty file. An update with one was refused with `InvalidPayloadSize` |
| `$schema`, `runtime`, `connectedDataSources` and `functions` are required | The source marks no member. Without each in turn the request was refused with `NullOrEmptyArgument`, or for `runtime` with `UnsupportedArgument`. `[]` is accepted for the two lists. A function without `name` was refused with `NullOrEmptyArgument`. A `$schema` of another text was accepted, and the address in the entry was stored |
| `runtime` is `PYTHON` | The source also gives `NOTASSIGNED`. Fabric refused it and named `PYTHON` as the only value |
| `functions` lists every function of the script | Fabric takes the list from the script. A listed function that the script does not have was dropped without an error, and a function of the script that was not listed was added |
| `isPublicEndpointEnabled` | New functions that were not listed, or listed by name alone, were stored with `true`. A function already stored with `false` kept it when an update did not list it |
| An `Execute` job needs `isPublicEndpointEnabled` | Of two functions in one item that differ only in this setting and their name, the job of the one with `true` completed and wrote its file. The job of the other failed with no reason given, though a notebook could call it |
| `fabric-user-data-functions` is always listed | Not in the source. A create that listed only another package, and an update of an item with a function that left out `libraries`, left out `public` or sent it empty, were refused with `FabricUdfLibraryNotFoundInImportList`. A create with empty lists was accepted, and Fabric added version 1.0 |
| `fabric-user-data-functions` is 1.0.167 | The source asks for 1.0.0 or later, and only for pandas types. In one item with seven functions, one of them with `fn.FabricVariablesClient`, no function ran with 1.0.0, and all ran when only the version was changed to 1.0.167, the newest one on PyPI that day. Functions without that class ran with 1.0 and 1.0.0, the pandas types included |
| A missing package stops every function | Not in the source. Fabric accepted a script that imports pandas without the package, and then no function of the item ran. An item with a `KeyVault` connection, a `CosmosDB` connection and the context, without `azure-keyvault-secrets`, ran none of them. In an item of its own, each ran, `KeyVault` with that package. That the missing package stopped the other two is inferred from the pandas case |
| `name` and `version` of a library | Without `version`, and without `name` in either list, the update was refused with `NullOrEmptyArgument`. A version of `fabric-user-data-functions` that does not exist was accepted and stored |
| A parameter with a default | The source says a caller can leave it out. `notebookutils.udf` refused the call without it, and accepted the call with it. This is not in the entry |
| `type` of a public library is not in the entry | Without it, and with `WHEEL`, Fabric stored `PYPI` |
| `type` of a private library is `WHEEL` | With `PYPI`, and without `type`, the update succeeded and Fabric dropped the wheel |
| The values of `artifactType` | The source types it as text, and lists nine values for the bindings of `functions.json`. Fabric refused another value and named these ten, `EventDefinition` included. `artifactType` left out was refused in the same way |
| Which ID goes with which value | A warehouse was accepted as `Warehouse` and as `DataWarehouse`, and stored as `Warehouse` both times. A mirrored database was accepted as `MountedRelationalDatabase` and refused as `MountedWarehouse` with `ConnectionSourceNotFound`; its SQL endpoint was accepted as `MountedWarehouse` |
| A mirrored database is `MountedRelationalDatabase` | Not in the source. With the database's ID, the function was connected to that database. With `MountedWarehouse` and the ID of its SQL endpoint, the function ran without an error, but was connected to another database of the workspace. It did so in two runs. The mirror had not been started, and only the name of the connected database was read |
| `artifactId` is required | Without it Fabric looked for an all-zero ID and answered `ConnectionSourceNotFound` |
| `alias` is required | Without it Fabric made an alias from the item's name, so the script's alias did not match |
| `workspaceId` is required | Without it, and with the all-zero ID of the source's example, Fabric refused a lakehouse in the function's own workspace with `ConnectionSourceNotFound` |
| A lakehouse is a `FabricLakehouseClient` | A script that declared `fn.FabricSqlConnection` for a `Lakehouse` source got a `FabricLakehouseClient`, and its `connect()` failed. The SQL endpoint of the lakehouse was refused as `LakeWarehouse` with `PBIServiceException` and as `DataWarehouse` with `ConnectionSourceNotFound`, and the lakehouse as `LakeWarehouse` with `ConnectionSourceNotFound` |
| The first two lines of the script, and `@udf.function()` | Without the two lines, or without the decorator, the update succeeded and Fabric stored no function |
| An update without `function_app.py` | The stored script stayed. A changed endpoint setting and description were ignored; with the script sent, the same change was stored. A library that was added, a data source that was changed and one that was left out were stored as sent |
| An update removes what is left out | The source says nothing about it. A data source, a public library and a wheel left off their lists were gone |
| Every listed wheel is sent again | The source says nothing about it. An update that listed a stored wheel without its part was refused with `MissingDefinitionPart` |
| `name` of a private library | The source calls it the name of the package. It is the file name of the part: without `.whl`, Fabric answered `MissingDefinitionPart` |
| `function_app.py` is required | The source says so too, but Fabric accepted a create without it, and one with no definition at all. Neither item had a function |

### Confirmed as the source states it

| Entry | Result |
| --- | --- |
| A plain function | It returned its result from a notebook and ran as a job |
| `definition.json` is required | Refused with `MissingDefinitionPart`, on create and on update |
| The data sources | From one item, functions read a file and a table of a lakehouse, a table of a warehouse, a table of a SQL database and a value of a variable library, each with the class that the entry names |
| The context and the generic connections | The context held the caller. `KeyVault` and `CosmosDB` each gave a token credential |
| An alias that is not in `connectedDataSources` | Fabric accepted the definition. The call failed and named the alias; the other functions of the item ran |
| A lakehouse in another workspace | One function read a file from it and two others wrote files to it |
| A public library | The function returned the version that the definition pinned |
| A private wheel | The function called the module in it |
| Names and types in the script | An underscore in a parameter name, a parameter without a type, a missing return type, and a parameter named `req`, `context` or `reqInvocationId` were each refused with `MetadataValidationError`. The message names the function, its line and the parameter |
| The data types | One function took every plain type and `list[int]`, and another a DataFrame and a Series. One that returns `None` worked |

### For the operations, not in the entry

- `definition.format` with `JSON` was refused with `InvalidDefinitionFormat`, on create and on update. No request needed a format.
- An update soon after the last one was refused with `DeployCooldownBlock`, which gives the seconds to wait.
- An `Execute` job takes the function in `parameters`, under `FunctionName` (`functionName` also worked), and the function's own parameters beside it. `Text` and `Integer` worked and `Automatic` was refused with `InvalidJobParameters`. The same values in `executionData` failed with no reason given, as did a job without a parameter that the function needs.

### Not tested

- `AzureSql`. Fabric accepted a connection's ID and an invented ID alike, so that a save succeeds shows nothing. The function was not called, because Azure SQL was not to be read by a function here. Microsoft's page on data sources does not list Azure SQL.
- `LakeWarehouse` with an ID that Fabric accepts, and `EventDefinition`, which the source does not describe.
- pandas with library version 1.0.167. It ran with 1.0.
- A read from a Key Vault or a Cosmos DB database. Only the token was fetched.
- A public endpoint, which was not to be turned on again: whether a function stored with `true` keeps it when an update names it without the setting, and whether an `Execute` job may leave out a parameter with a default. No public URL was called.

## Decisions

- `.platform` is left out. The source says it is optional, and no request needed it.
- `resources/functions.json` is left out, because sending it changed nothing.
- `libraries` is marked as required. An update without it was accepted only on an item that had no function.
- Functions named `context` and `reqInvocationId` ran, although the source reserves these names. The entry forbids them only for parameters.
- The note on `artifactType` names the five values that worked, and not as `values`, since Fabric accepts more. The other five that Fabric names are left out: `DataWarehouse` is stored as `Warehouse`, `MountedWarehouse` reached the wrong database, `LakeWarehouse` was refused with each ID tried, and `AzureSql` and `EventDefinition` have not been shown to work.
- `isPublicEndpointEnabled` is marked as required. Left out, Fabric stores `true` for a new function.
- `function_app.py` is marked `required_on` create: an update keeps the stored script when it is left out.
