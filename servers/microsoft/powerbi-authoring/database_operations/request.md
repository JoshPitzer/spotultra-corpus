The operation to run and its fields.

```json
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"database_operations","arguments":{"request":{"operation":"List"}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"database_operations","arguments":{"request":{"operation":"Create","createDefinition":{"workspaceName":"<workspace name>","databaseName":"Sales","description":"Sales model"}}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"database_operations","arguments":{"request":{"operation":"Update","connectionName":"<connection name>","updateDefinition":{"compatibilityLevel":1701,"description":"Sales model"}}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"database_operations","arguments":{"request":{"operation":"ExportTMDL","tmdlExportOptions":{"serializationOptions":{"includeChildren":true},"maxReturnCharacters":-1}}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"database_operations","arguments":{"request":{"operation":"ExportTMSL","tmslExportOptions":{"tmslOperationType":"CreateOrReplace"}}}}
```

| `operation` | Required | Optional |
|---|---|---|
| `List` | – | `connectionName` |
| `Create` | `createDefinition.workspaceName`, `createDefinition.databaseName` | `createDefinition.description` (≤ 256 chars), `createDefinition.directLakeSources` |
| `Update` | `updateDefinition` with at least one property | `connectionName`, `updateDefinition.name` (else the connection's database) |
| `ExportTMDL` | – | `connectionName`, `tmdlExportOptions` |
| `ExportTMSL` | `tmslExportOptions.tmslOperationType` | `connectionName`, `tmslExportOptions.refreshType`, `.includeRestricted`, `.formatJson`, `.maxReturnCharacters` |
| `Help` | – | – |

- `operation` is case-insensitive; keys are camelCase as shown (a `"Operation"` key is refused by the gateway).
- `Create` ignores `connectionName`: it connects to the new model as `<workspace>-<model>`.
- `createDefinition.directLakeSources`: `[{"artifact":{"workspaceId":"<id>","id":"<lakehouse id>"},"tables":["sales"]}]`, or `artifact` by `workspaceName` + `name`, not both. Without it the model is empty.
- `updateDefinition` fields: `description`, `compatibilityLevel` (1701+ needed for calendars; cannot be lowered), `collation`, `language` (LCID), `annotations` `[{"key":"","value":""}]`. The name cannot change.
- `tmslOperationType`: `Create`, `CreateOrReplace`, `Alter`, `Delete`, `Refresh` (with `refreshType`: `Full`, `ClearValues`, `Calculate`, `DataOnly`, `Automatic`, `Add`, `Defragment`). It only builds the script; nothing is run.
- `maxReturnCharacters`: default 10000, `-1` all, `0` none. Longer output is cut silently.
- `ExportTMDL` without `includeChildren: true` returns only the database header.

Errors (`isError: true`):
- `Missing required parameters for Update operation: UpdateDefinition`
- `Missing required parameters for ExportTMSL operation: TmslExportOptions`
- `Invalid TmslOperationType 'Bogus'. Valid values: Create, CreateOrReplace, Alter, Delete, Refresh`
- `The Create operation requires a semantic model name. Provide CreateDefinition.DatabaseName.`
- Lowering `compatibilityLevel`: `Tabular databases do not support CompatibilityLevel downgrade. Current CompatibilityLevel: '1701'. Requested CompatibilityLevel: '1604'.`
