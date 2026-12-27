# Item definition 40: warehouse

## Source

- [Warehouse definition](https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/warehouse-definition): the two formats, their parts and which of them are required.
- [Create Warehouse](https://learn.microsoft.com/en-us/rest/api/fabric/warehouse/items/create-warehouse): the two collations, that `creationPayload` and a definition exclude each other, and the size limit.
- [Update Warehouse Definition](https://learn.microsoft.com/en-us/rest/api/fabric/warehouse/items/update-warehouse-definition): that an update overrides the definition, and the size limit.
- The project file Fabric returns for an empty warehouse: the names `DSP` and `DefaultCollation`, the value of `DSP` and the case-sensitive collation.

## Service behaviour

Tested on 2026-12-23, 2026-12-24 and 2026-12-25 (UTC) in a development tenant, with creates, updates and reads of warehouses that differed in one part or setting. After each create or update that Fabric reported as successful, a SQL query or a read of the definition checked what was there. The project settings were found by adding one at a time until the create worked.

### Where the service differs from Microsoft's pages, or says more

Keep these as they are when the source is read again. Change one only on a new test.

| Entry | Result |
| --- | --- |
| `.sql` files to build go in a folder | The article's pattern also covers the root. A create and an update with a table's file in the root succeeded and made no table, even with a project that Fabric would have refused. Fabric had saved the file as a shared query |
| Any folder is built | Files in one folder, four folders deep, and in a folder and file with a space in the name were all built. The article shows only its own layout by schema and object type |
| `Sdk` with `@Name` and `@Version` | The article names only the SDK. Without `Sdk` the build failed with no target; without a version the SDK could not be resolved |
| Any `@Version` | 0.1.19-preview, 1.0.0, 2.2.0, 2.3.0-preview.2 and an invented 99.0.0 all built the same table, so the number seems not to select the SDK in every case. The entry gives one real version |
| `DSP` is required, with one value | Not in the article. Without it the build failed for lack of a schema provider. The value for SQL Server 2022 was refused as a platform that cannot be published to a warehouse |
| `DefaultCollation` is required | Not in the article. Without it, or with only `ModelCollation`, a create was refused, because a case-insensitive model cannot go to a case-sensitive warehouse |
| `DefaultCollation` sets the collation of a new warehouse | With the case-insensitive value, the new warehouse and its text column had that collation. A value outside the two was refused with `UnknownError` |
| `DefaultCollation` on an update | The case-insensitive value was refused on a case-sensitive warehouse, and so was a case-insensitive dacpac. A case-insensitive warehouse accepted the other value, and a project without the setting, and kept its own collation |
| The file decides, not `definition.format` | The article lists the main file and the `.sql` files under a format. A dacpac without a format, and a project with `dacpac`, both worked. A format outside the two was refused with `InvalidDefinitionFormat` |
| `.sql` files only beside the project | One in a folder beside a dacpac was accepted and ignored |
| `.sharedqueries/` goes with both formats | The article lists it only for `sqlproj`. Beside a dacpac it was saved too |
| No exclusion of `.sharedqueries` in the project | The article says the folder is excluded. A shared query was saved and not built by a project without the exclusion |
| An update keeps what is left out | The article says only that a dacpac deployment works out the changes, and the update page that the definition is overridden. A table with rows, an empty table, a view, a procedure, a function and a shared query left out of a `sqlproj` update all stayed. So did each of these kinds on an update with an empty dacpac |
| An update must send what a sent object refers to | A view sent without its table failed to build, although the table was in the warehouse. With the table it was altered |
| A column left out of a table | With rows in the table the update failed, in both formats, and nothing changed. In an empty table, with `sqlproj`, the column was dropped |
| A schema other than `dbo` needs its own file | Not in the article. A create and an update with a table in a new schema failed on the unresolved schema. With a file that creates the schema, the update made the table |

### Confirmed as the source states it

| Entry | Result |
| --- | --- |
| `sqldw.dacpac` | The tables and the view of the dacpac were created. A case-insensitive dacpac gave the new warehouse that collation. Both dacpacs came from Fabric's own `getDefinition`. One built outside Fabric with `Microsoft.Build.Sql` 2.4.0, from a project with the settings of the entry, also worked without a format: its three tables, one in a new schema, were created, and the warehouse had its collation |
| `sqldw.sqlproj` | The table was created |
| One main part, always | None, or two `.sqlproj` files, was refused with `InvalidDefinitionFormat` |
| `creationPayload` is not sent with a definition | Refused with `RequestWithDefinitionAndCreationPayloadNotSupported` |
| `.sql` parts can be left out | A project alone gave an empty warehouse |
| `.sharedqueries/{file_name}.sql` | Saved under its name, a space, parentheses and an accented letter included. The same name on an update replaced the text |

### Also seen, not in the entry

- The names of the main parts are free: `definition.dacpac` and `other.sqlproj` worked. `getDefinition` names both after the warehouse. The entry gives the article's names.
- A definition read back and sent whole to a new warehouse, with the extra files Fabric adds, created the same objects.
- `Microsoft.Build.Sql/2.2.0` in an `Sdk` attribute of `Project` also worked.
- A create that failed in the build or the deployment left an empty warehouse behind. An update then filled it.
- A column added to a table with rows was added, and the rows stayed.

### Not tested

- Whether an update keeps permissions it leaves out. That needs a grant in the warehouse, which the test rules exclude.
- The size limit of 128 MB on the operation pages.

## Decisions

- No part has `formats`, because none depends on `definition.format`. That one of the two main files is always sent stands in the `note` of the whole definition.
- `on_update` stands on the whole definition, because both formats behave alike.
- `.platform` is left out. No create or update needed it.
- The scripts and the dacpac are listed and not described: the client designs them.
- The size limit is left out: it belongs to the operations, not to the item type.
- The format an operation uses when none is given is in its own value source (`if_omitted`), not here.
- What `DefaultCollation` sets stands under `on_create`: a warehouse keeps the collation it was made with.
