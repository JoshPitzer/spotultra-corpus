The operation to run and its fields. Item fields are lists, even for one item; each item names its `tableName`.

```json
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"column_operations","arguments":{"request":{"operation":"List","filter":{"tableNames":["Sales"]}}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"column_operations","arguments":{"request":{"operation":"Get","references":[{"tableName":"Sales","name":"Region"}]}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"column_operations","arguments":{"request":{"operation":"Create","definitions":[{"tableName":"Sales","name":"Amount x10","expression":"Sales[Amount] * 10","dataType":"Int64"}]}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"column_operations","arguments":{"request":{"operation":"Create","definitions":[{"tableName":"Numbers","name":"B","sourceColumn":"B","dataType":"String"}]}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"column_operations","arguments":{"request":{"operation":"Update","definitions":[{"tableName":"Sales","name":"Amount x10","formatString":"#,0","summarizeBy":"None","displayFolder":"Calc"}]}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"column_operations","arguments":{"request":{"operation":"Rename","renameDefinitions":[{"tableName":"Sales","currentName":"Amount x10","newName":"Amount Ten"}]}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"column_operations","arguments":{"request":{"operation":"Delete","references":[{"tableName":"Sales","name":"Amount Ten"}]}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"column_operations","arguments":{"request":{"operation":"ExportTMDL","references":[{"tableName":"Sales","name":"Region"}]}}}
```

| `operation` | Required | Optional |
|---|---|---|
| `List` | – | `filter.tableNames`, `filter.displayFolders`, `filter.maxResults` (default 200) |
| `Get` | `references[]` with `tableName`, `name` | `options.continueOnError` |
| `Create` | `definitions[]` with `tableName`, `name`, and `expression` (calculated) or `sourceColumn` (data) | `dataType`, `formatString`, `summarizeBy`, `displayFolder`, `isHidden`, `isKey`, `sortByColumn`, `dataCategory`, `description`, `annotations`, `options` |
| `Update` | `definitions[]` with `tableName`, `name` | the properties to change |
| `Rename` | `renameDefinitions[]` with `tableName`, `currentName`, `newName` | `options` |
| `Delete` | `references[]` with `tableName`, `name` | `shouldCascadeDelete` (default true), `options` |
| `ExportTMDL` | `references` (one) | `tmdlExportOptions` |
| `Help` | – | – |

- `operation` is case-insensitive; keys are camelCase as shown (a `"Operation"` key is refused by the gateway). `connectionName` is optional everywhere.
- `dataType` is inferred for calculated columns when omitted.
- `options`: default `{"continueOnError":false,"useTransaction":true}`. `continueOnError: true` alone still rolls back everything on one failure; add `useTransaction: false` to keep the successes.

Errors (`isError: true`, per item in `results[]`):
- `TableName is required`
