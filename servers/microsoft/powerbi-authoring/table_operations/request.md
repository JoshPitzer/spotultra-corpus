The operation to run and its fields. Item fields are lists, even for one item.

```json
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"table_operations","arguments":{"request":{"operation":"List"}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"table_operations","arguments":{"request":{"operation":"GetSchema","references":[{"name":"Sales"}]}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"table_operations","arguments":{"request":{"operation":"Create","definitions":[{"name":"Dates","daxExpression":"CALENDAR(DATE(2026,1,1),DATE(2026,12,31))"}]}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"table_operations","arguments":{"request":{"operation":"Create","definitions":[{"name":"Numbers","mode":"Import","mExpression":"let Source = #table(type table [A = Int64.Type], {{1},{2}}) in Source","columns":[{"name":"A","dataType":"Int64"}]}]}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"table_operations","arguments":{"request":{"operation":"Update","definitions":[{"name":"Dates","description":"Calendar","isHidden":false}]}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"table_operations","arguments":{"request":{"operation":"MarkAsDateTable","markAsDateTableDefinitions":[{"tableName":"Dates","dateColumnName":"Date"}]}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"table_operations","arguments":{"request":{"operation":"CreateFieldParameter","fieldParameterDefinitions":[{"name":"Slice by","fields":[{"tableName":"Sales","name":"Region","objectType":"Column"},{"name":"Total Amount","objectType":"Measure","displayName":"Amount"}]}]}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"table_operations","arguments":{"request":{"operation":"RefreshWithAPI","references":[{"name":"Dates"}],"refreshType":"Calculate"}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"table_operations","arguments":{"request":{"operation":"CheckStatusOfRefreshWithAPI","requestId":"<request id>"}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"table_operations","arguments":{"request":{"operation":"Rename","renameDefinitions":[{"currentName":"Dates","newName":"Calendar"}]}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"table_operations","arguments":{"request":{"operation":"Delete","references":[{"name":"Calendar"}]}}}
```

| `operation` | Required | Optional |
|---|---|---|
| `List` | – | – |
| `Get` | `references[].name` | `options.continueOnError` |
| `GetSchema` | `references` (one): columns, measures with DAX, hierarchies, relationships | – |
| `Create` | `definitions[]` with `name` and one source: `daxExpression` (calculated), `mExpression` + `columns`, `entityName` + `expressionSourceName` or `dataSourceName` + `columns`, or `sqlQuery` + `dataSourceName` + `columns` | `mode`, `partitionName`, `description`, `isHidden`, `dataCategory`, `annotations`, `options` |
| `Update` | `definitions[]` with `name` | `description`, `isHidden`, `dataCategory`, …; on a single-partition table the same-kind source: `daxExpression`, `mExpression`, or `entityName` |
| `Rename` | `renameDefinitions[]` with `currentName`, `newName` | `options` |
| `Delete` | `references[].name` | `shouldCascadeDelete` (default true), `options` |
| `MarkAsDateTable` | `markAsDateTableDefinitions[].tableName` | `dateColumnName` (auto-detected only for a unique or key DateTime column) |
| `CreateFieldParameter` | `fieldParameterDefinitions[]` with `name`, `fields[]` (`name`, `objectType` `Column`/`Measure`; `tableName` for columns) | `fields[].displayName` |
| `RefreshWithAPI` | – (no `references`: whole model) | `references` (one table), `refreshType` |
| `CheckStatusOfRefreshWithAPI` | `requestId` | – |
| `CancelRefreshWithAPI` | `requestId` | – |
| `ExportTMDL` | `references` (one) | `tmdlExportOptions` |
| `ExportTMSL` | `references` (one), `tmslExportOptions.tmslOperationType` | `tmslExportOptions.refreshType`, `.maxReturnCharacters` |
| `Help` | – | – |

- `operation` is case-insensitive; keys are camelCase as shown (a `"Operation"` key is refused by the gateway). `connectionName` is optional everywhere.
- Calculated (`daxExpression`) tables and field parameters derive their columns; give no `columns`. They need a `Calculate` refresh before they hold data.
- `columns[]` entries: `name`, `dataType` (`String`, `Int64`, `Double`, `Decimal`, `DateTime`, `Boolean`), optional `sourceColumn` (defaults to `name`).
- `refreshType`: `Automatic` (default), `Full`, `DataOnly`, `Calculate`.
- `Update` cannot change `columns`, `mode`, `partitionName` or `sqlQuery`.
- `ExportTMSL` only builds the script; nothing runs.
- `options`: default `{"continueOnError":false,"useTransaction":true}`: one failure rolls back the batch.

Errors (`isError: true`, per item in `results[]`):
- `Columns are required. The schema cannot be automatically inferred from the partition source expression - you must explicitly define the columns.`
- `The name of the object 'Table' cannot be the reserved string 'Measures'.`
- `Table '<name>' not found`
- `No suitable date column found in table '<name>'. ... Please specify DateColumnName explicitly.`
- `Update` with `mode`/`columns`: `Table Update does not support create-only partition source or schema fields: Mode, Columns. ...`
