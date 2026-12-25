# Item definition 22: lakehouse

## Source

- [Lakehouse definition](https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/lakehouse-definition): the format, the parts, and the members of the four files.
- [Lakehouse git integration and deployment pipelines](https://learn.microsoft.com/en-us/fabric/data-engineering/lakehouse-git-deployment-pipelines): the refusal of an update when data access roles are not tracked, and that tracking is then turned on in the lakehouse settings; that git updates and deployments delete shortcuts left out and keep the data in tables and files; that a OneLake shortcut can hold a `connectionId`; and that only an Admin or Member can sync roles.
- [Create Shortcut](https://learn.microsoft.com/en-us/rest/api/fabric/core/onelake-shortcuts/create-shortcut) and [Create Or Update Data Access Roles](https://learn.microsoft.com/en-us/rest/api/fabric/core/onelake-data-access-security/create-or-update-data-access-roles): the bodies whose form the shortcuts and roles files repeat.

## Service behaviour

Tested on 2026-12-24 and 2026-12-25 (UTC) in a development tenant, with creates and updates of lakehouses that differed in one file or member. After an update, shortcuts and roles were read back through their own operations, and files through the item's definition.

### Where the service differs from Microsoft's pages, or says more

Keep these as they are when the source is read again. Change one only on a new test.

| Entry | Result |
| --- | --- |
| `defaultSchema` turns schemas on | The source describes it as the status of an execution. A create with `dbo` made a lakehouse with that default schema, and one with `{}` made a lakehouse without schemas |
| `defaultSchema` is only `dbo` | The source shows `dbo` in an example. Fabric refused another name, `DBO` and empty text with `InvalidDefaultSchemaName`, which names `dbo` |
| `defaultSchema` cannot change | Not in the source. An update that added it to a lakehouse without schemas, and one that left it out of a lakehouse with them, were refused with `UpdateDefaultSchemaNotSupported` |
| No `creationPayload` with a definition | Not in the source. A create with a definition and `enableSchemas` was refused with `RequestWithDefinitionAndCreationPayloadNotSupported` |
| A file left out of an update | Not in the source. An update with only `lakehouse.metadata.json` kept all shortcuts and all roles |
| Shortcuts left out of the array | The source says so only for git and deployments. An update with one of three shortcuts deleted the other two, and one with `[]` deleted all. The files of a target table were unchanged after its shortcut was deleted. A shortcut sent again with another target path was changed |
| Roles left out of the array | An update with one of two roles deleted the other. One with `[]` was accepted and deleted nothing |
| The roles file replaces `DefaultReader` | Not in the source. A new lakehouse has this role, which lets everyone with `ReadAll` read everything. After a create or update whose file did not name it, it was gone. A create that sent it with another role made both |
| Microsoft Entra members | The source says they are ignored. Fabric added a member named in the file, on a create, and on an update both to a new role and to an existing one. A member already in a role stayed when the file left members out or sent an empty list. The definition that Fabric returns leaves them out |
| A row constraint needs `type` | The source gives it only `tablePath` and `value`. Fabric failed that with `FailedToParseContent`, and took it with `type` as `Fabric`, which is how the definition it returns has it. The operation that sets roles takes the constraint without `type` |
| `alm.settings.json` left out of an update | Not in the source. The stored settings went back to the default. The next update that enabled `DataAccessRoles` was refused. A lakehouse stored with `Shortcuts` disabled took a shortcuts file again once the settings were left out |
| Azure Blob Storage and OneDrive or SharePoint shortcuts are disabled by default | The source says shortcuts are enabled. Without settings, a create with a shortcut of either type succeeded, made no shortcut and reported nothing. With the type enabled, the same create failed on its invented connection, as an ADLS Gen2 shortcut did without settings. With an existing connection the ADLS Gen2 shortcut failed too, because that connection may not read the storage |
| Enabling what is disabled | The source says this of roles. Fabric refused it with `LakehouseImportUserActionNeededForObjectOverwrite` for `DataAccessRoles`, also when the only role was `DefaultReader` and when no roles file was sent, for `Shortcuts`, and for each of the two shortcut types that are disabled by default |
| `Shortcuts` in `objectTypes` | Not in the source. Settings with only `DataAccessRoles` were refused with `InvalidAlmTrackingSettings` |
| `version` can be left out | The source marks it as required. An update without it was accepted and stored it as null |
| `subObjectTypes` takes all eight target types | The source lists six names. Fabric also accepted and stored `Shortcuts.AzureBlobStorage` and `Shortcuts.OneDriveSharePoint` on a create, and refused an unknown name |
| Types not enabled in `subObjectTypes` are skipped | Not in the source. With another type enabled, a OneLake shortcut was not made and nothing was reported, whether OneLake was left off the list or set to `Disabled`. A list that held only OneLake as `Disabled` did not stop it. An ADLS Gen2 shortcut that failed on its connection without settings was skipped, and the create succeeded, once only Azure Blob Storage was enabled. On an update, an existing OneLake shortcut was neither changed nor deleted while its type was not enabled, also when the array was empty |
| All-zero GUIDs only for this lakehouse | The source lets the all-zero workspace stand for the current one. With it and the real ID of another lakehouse in the same workspace, the update failed with `MissingShortcutDependency`. With the real workspace ID it succeeded |

### Confirmed as the source states it

| Entry | Result |
| --- | --- |
| `lakehouse.metadata.json` is required | A create and an update without it, and a create with the content under another file name, were refused with `InvalidLakehouseImportPayload` |
| The other files can be left out | Creates without them succeeded |
| Shortcuts | A create with two table shortcuts and one file shortcut made all three. A query through one of the table shortcuts returned the target's rows |
| All-zero `workspaceId` and `itemId` | On a create and on an update, the shortcut pointed at the lakehouse itself |
| `target.type` | A shortcut without it failed with `InvalidShortcutDefinition` |
| The shortcuts file is an array | An object failed with `FailedToParseContent` |
| `DataAccessRoles` is disabled by default | Without `alm.settings.json`, and with the type disabled, the roles file was skipped and nothing was reported. With it enabled, the roles were made. A roles file sent without the settings to a lakehouse that had it enabled was skipped too, and deleted no role |
| `subObjectTypes` is only for `Shortcuts` | On `DataAccessRoles` it was refused with `InvalidAlmTrackingSettings` |
| Column constraints in a role | Stored as sent |
| `Shortcuts` can be disabled | A shortcuts file sent with it disabled made nothing on a create, and `[]` deleted nothing on an update |
| All-zero `sourcePath` | Fabric stored the lakehouse's own IDs. The real IDs were accepted too |
| `permission` has two elements | A role with one failed with `InvalidDataAccessRolesPayload` |
| `itemAccess` | A value outside the list failed with `FailedToParseContent` |
| `version`, `name` and `state` | Another version was refused with `InvalidAlmTrackingSettings`. An unknown object type or state, a type without `state`, and settings without `objectTypes` were refused with `FailedToParseContent` |
| Tables and files are kept | A lakehouse with schemas kept its own table and file through an update that deleted its shortcuts. One without schemas kept its table |

Fabric also accepted these without a warning: a shortcut to a table that does not exist, a shortcut `path` without its leading slash (stored with it), and an unknown member in `lakehouse.metadata.json` (not stored). A shortcut with the name of an existing table was refused, and that update changed nothing. `LakehouseDefinitionV1` as `definition.format` was accepted on a create and on an update, and is not needed.

### Not tested

- Working shortcuts to targets outside OneLake: each type needs a connection that may read such a store. The one tried, to ADLS Gen2, may not.
- `connectionId` on a OneLake target, which needs a OneLake connection.
- Turning `DataAccessRoles` on in the lakehouse settings and repeating the refused update. It needs the portal: open the settings of a lakehouse made without `alm.settings.json`.
- What a role's members can read, which needs another user.
- Sending roles as a Contributor, which needs another user.

## Decisions

- The shortcuts and roles files are listed and not described. Both are optional, and the operations that create shortcuts and set roles state the same bodies. The notes hold only what those operations do not say.
- `version` is kept although it can be left out, because Fabric then stores it as null.
- `.platform` is left out. The source marks it as not required, and no create or update needed it.
- `subObjectTypes` is kept, because Azure Blob Storage and OneDrive or SharePoint shortcuts need it.
- That a list with only disabled sub types skips nothing is not in the entry: the note says what an enabled one does.
- The rule on `creationPayload` and the note on `defaultSchema` stand under `on_create`: an update takes no `creationPayload` and cannot change `defaultSchema`.
