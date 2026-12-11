The operation to run and its fields. Item fields are lists, even for one item.

```json
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"measure_operations","arguments":{"request":{"operation":"List","filter":{"tableNames":["Sales"],"maxResults":200}}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"measure_operations","arguments":{"request":{"operation":"Get","references":[{"name":"Total Amount"}]}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"measure_operations","arguments":{"request":{"operation":"Create","definitions":[{"name":"Row Count","tableName":"Sales","expression":"COUNTROWS(Sales)","displayFolder":"Counts"}]}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"measure_operations","arguments":{"request":{"operation":"Update","definitions":[{"name":"Row Count","tableName":"Sales","expression":"COUNTROWS(Sales) + 0","description":"Rows"}]}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"measure_operations","arguments":{"request":{"operation":"Rename","renameDefinitions":[{"currentName":"Row Count","newName":"Rows"}]}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"measure_operations","arguments":{"request":{"operation":"Move","moveDefinitions":[{"name":"Rows","destinationTableName":"Metrics"}]}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"measure_operations","arguments":{"request":{"operation":"Delete","references":[{"name":"Rows","tableName":"Metrics"}]}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"measure_operations","arguments":{"request":{"operation":"ExportTMDL","references":[{"name":"Total Amount"}]}}}
```

| `operation` | Required | Optional |
|---|---|---|
| `List` | – | `filter.tableNames`, `filter.displayFolders` (case-insensitive), `filter.maxResults` (default 200) |
| `Get` | `references[].name` | `references[].tableName`, `options.continueOnError` |
| `Create` | `definitions[]` with `name`, `tableName`, `expression` | `formatString`, `description`, `displayFolder`, `isHidden`, `dataType`, `dataCategory`, `formatStringExpression`, `detailRowsExpression`, `annotations`, `options` |
| `Update` | `definitions[]` with `name`, `tableName` (its current table) | the properties to change, as for `Create` |
| `Rename` | `renameDefinitions[]` with `currentName`, `newName` | `tableName` |
| `Move` | `moveDefinitions[]` with `name`, `destinationTableName` | `currentTableName` |
| `Delete` | `references[].name` | `tableName`, `shouldCascadeDelete` (default true), `options` |
| `ExportTMDL` | `references` (only the first is exported) | `tmdlExportOptions` |
| `Help` | – | – |

- `operation` is case-insensitive; keys are camelCase as shown (a `"Operation"` key is refused by the gateway). `connectionName` is optional everywhere.
- `tableName` may be left out of references when the measure name is unique in the model.
- `options`: default `{"continueOnError":false,"useTransaction":true}`: one failing item rolls back the whole batch. `{"continueOnError":true,"useTransaction":false}` keeps the items that succeeded.
- An invalid DAX expression is still saved, with a `SemanticError` warning.
- `ExportTMDL` with several references exports the first and warns `Only the first object will be exported`.

Errors (`isError: true`):
- `Measure '<name>' already exists in table '<table>'`
- `Must specify host table name when creating a measure.`
- `Measure [<name>] not found in the model`
- `Measure [<name>] doesn't belong to table '<table>'.` (`Update` with another table: use `Move`)
- `References is required for Get operation`
