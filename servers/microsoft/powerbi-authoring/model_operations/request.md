The operation to run and its fields.

```json
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"model_operations","arguments":{"request":{"operation":"Get"}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"model_operations","arguments":{"request":{"operation":"Update","connectionName":"<connection name>","definition":{"description":"Sales model","discourageImplicitMeasures":true}}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"model_operations","arguments":{"request":{"operation":"RefreshWithAPI","refreshType":"Full","tableName":"Sales"}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"model_operations","arguments":{"request":{"operation":"CheckStatusOfRefreshWithAPI","requestId":"<request id>"}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"model_operations","arguments":{"request":{"operation":"ExportTMDL","tmdlExportOptions":{"serializationOptions":{"includeChildren":true},"maxReturnCharacters":-1}}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"model_operations","arguments":{"request":{"operation":"ExportVerifiedAnswers","exportVerifiedAnswersOptions":{"workspaceId":"<workspace id>","modelObjectId":"<semantic model id>"}}}}
```

| `operation` | Required | Optional |
|---|---|---|
| `Get` | – | `connectionName`, `modelName` |
| `GetStats` | – | `connectionName` |
| `Update` | `definition` with the properties to change | `connectionName` |
| `Rename` | `newName` | `connectionName` |
| `RefreshWithAPI` | – | `refreshType`, `tableName` |
| `CheckStatusOfRefreshWithAPI` | `requestId` | – |
| `CancelRefreshWithAPI` | `requestId` | – |
| `ExportTMDL` | – | `tmdlExportOptions` |
| `ExportVerifiedAnswers` | `exportVerifiedAnswersOptions.workspaceId`, `.modelObjectId` | – |
| `Create` | – | Not implemented on this server: use `database_operations` `Create`. |
| `Help` | – | – |

- `operation` is case-insensitive; keys are camelCase as shown (a `"Operation"` key is refused by the gateway).
- `definition` (Update): model properties such as `description`, `culture`, `defaultMode`, `discourageImplicitMeasures`, `annotations` `[{"key":"","value":""}]`. `annotations`, `extendedProperties` and `bindingInfos` replace the whole existing list.
- `refreshType` for `RefreshWithAPI`: `Automatic` (default: only unloaded objects), `Full` (reload and recalculate), `DataOnly` (then `Calculate`), `Calculate` (recalculate only, e.g. calculated tables after a change).
- `Rename` returned success but `Get` still showed the name `Model`.
- `ExportTMDL`: without `includeChildren: true` only model properties; `maxReturnCharacters` default 10000, `-1` all, `0` empty `content`.

Errors (`isError: true`):
- `Missing required parameters for Rename operation: NewName`
- `CancelRefreshWithAPI` on a finished or unknown refresh: `Failed to cancel refresh - HTTP 404 ItemNotFound` (`Refresh history with requestId '<id>' is not found.`)
- `Create`: `Failed to create empty database: The method or operation is not implemented.`
