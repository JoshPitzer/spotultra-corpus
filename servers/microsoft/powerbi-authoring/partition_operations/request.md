The operation to run and its fields. Item fields are lists, even for one item; each names `tableName` and the partition `name`.

```json
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"partition_operations","arguments":{"request":{"operation":"List","filter":{"tableName":"Sales"}}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"partition_operations","arguments":{"request":{"operation":"Get","references":[{"tableName":"Sales","name":"Sales 2026"}]}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"partition_operations","arguments":{"request":{"operation":"Create","definitions":[{"tableName":"Sales","name":"Sales 2026","sourceType":"M","expression":"let Source = ... in Source"}]}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"partition_operations","arguments":{"request":{"operation":"Update","definitions":[{"tableName":"Sales","name":"Sales 2026","sourceType":"M","expression":"let Source = ... in Source"}]}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"partition_operations","arguments":{"request":{"operation":"RefreshWithAPI","tableName":"Sales","partitionName":"Sales 2026","refreshType":"Full"}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"partition_operations","arguments":{"request":{"operation":"CheckStatusOfRefreshWithAPI","requestId":"<request id>"}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"partition_operations","arguments":{"request":{"operation":"Rename","renameDefinitions":[{"tableName":"Sales","currentName":"Sales 2026","newName":"Sales current"}]}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"partition_operations","arguments":{"request":{"operation":"ExportTMSL","references":[{"tableName":"Sales","name":"Sales current"}],"tmslExportOptions":{"tmslOperationType":"Refresh","refreshType":"DataOnly"}}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"partition_operations","arguments":{"request":{"operation":"Delete","references":[{"tableName":"Sales","name":"Sales current"}]}}}
```

| `operation` | Required | Optional |
|---|---|---|
| `List` | – | `filter.tableName`, `filter.maxResults` |
| `Get`, `Delete` | `references[]` with `tableName`, `name` (optional when the table has one partition) | `options` |
| `Create` | `definitions[]` with `tableName`, `name`, `sourceType` and its source: `M` → `expression`; `Calculated` → `expression`; `Query` → `query` + `dataSourceName`; `Entity` → `entityName` + `expressionSourceName` or `dataSourceName`; `PolicyRange` → `startDateTime`, `endDateTime` | `mode`, `description`, `queryGroupName`, `options` |
| `Update` | `definitions[]` with `tableName`, `name` | `sourceType` + source fields, `description`, `mode`, `queryGroupName` |
| `Rename` | `renameDefinitions[]` with `tableName`, `currentName`, `newName` | – |
| `RefreshWithAPI` | `tableName`, `partitionName` (top-level fields) | `refreshType` (`Automatic` default, `Full`, `DataOnly`, `Calculate`) |
| `CheckStatusOfRefreshWithAPI`, `CancelRefreshWithAPI` | `requestId` | – |
| `ExportTMDL` | `references` (one) | `tmdlExportOptions` |
| `ExportTMSL` | `references` (one), `tmslExportOptions.tmslOperationType` | `tmslExportOptions.refreshType` |
| `Help` | – | – |

- `operation` is case-insensitive; keys are camelCase as shown (a `"Operation"` key is refused by the gateway; `Help` shows `PartitionName` in references, the schema's `name` works). `connectionName` is optional everywhere.
- `ExportTMSL` only builds the script; nothing runs.
- `options`: default `{"continueOnError":false,"useTransaction":true}`.

Errors (per item in `results[]`):
- `SourceType is required`
- `Partition name is required because table '<t>' contains 2 partitions. Available partitions: ...`
