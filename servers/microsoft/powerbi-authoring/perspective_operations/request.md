The operation to run and its fields. Item fields are lists, even for one item.

```json
{"server_id":"microsoft/powerbi-authoring","tool":"perspective_operations","arguments":{"request":{"operation":"List"}}}
{"server_id":"microsoft/powerbi-authoring","tool":"perspective_operations","arguments":{"request":{"operation":"Get","references":[{"name":"Sales view"}]}}}
{"server_id":"microsoft/powerbi-authoring","tool":"perspective_operations","arguments":{"request":{"operation":"Create","definitions":[{"name":"Sales view","description":"For sales users"}]}}}
{"server_id":"microsoft/powerbi-authoring","tool":"perspective_operations","arguments":{"request":{"operation":"AddTables","perspectiveName":"Sales view","tables":[{"tableName":"Sales"},{"tableName":"Date","includeAll":true}]}}}
{"server_id":"microsoft/powerbi-authoring","tool":"perspective_operations","arguments":{"request":{"operation":"AddColumns","perspectiveName":"Sales view","columns":[{"tableName":"Sales","columnName":"Region"}]}}}
{"server_id":"microsoft/powerbi-authoring","tool":"perspective_operations","arguments":{"request":{"operation":"AddMeasures","perspectiveName":"Sales view","measures":[{"tableName":"Sales","measureName":"Total Amount"}]}}}
{"server_id":"microsoft/powerbi-authoring","tool":"perspective_operations","arguments":{"request":{"operation":"AddHierarchies","perspectiveName":"Sales view","hierarchies":[{"tableName":"Date","hierarchyName":"Calendar"}]}}}
{"server_id":"microsoft/powerbi-authoring","tool":"perspective_operations","arguments":{"request":{"operation":"ListMeasures","filter":{"perspectiveName":"Sales view","tableName":"Sales"}}}}
{"server_id":"microsoft/powerbi-authoring","tool":"perspective_operations","arguments":{"request":{"operation":"ExportTMDL","references":[{"name":"Sales view"}],"tmdlExportOptions":{"serializationOptions":{"includeChildren":true}}}}}
```

| `operation` | Required | Optional |
|---|---|---|
| `List` | – | – |
| `Get` | `references[].name` | – |
| `Create` | `definitions[].name` | `description`, `annotations` |
| `Update` | `definitions[].name` | `description`, `annotations` |
| `Rename` | `renameDefinitions[]` with `currentName`, `newName` | – |
| `Delete` | `references[].name` | – |
| `ExportTMDL` | `references` (one) | `tmdlExportOptions` (members only with `includeChildren: true`) |
| `ListTables` | `filter.perspectiveName` | `filter.maxResults` |
| `ListColumns`, `ListMeasures`, `ListHierarchies` | `filter.perspectiveName`, `filter.tableName` | `filter.maxResults` |
| `AddTables`, `UpdateTables` | `perspectiveName`, `tables[].tableName` | `tables[].includeAll` (show every object of the table) |
| `GetTables`, `RemoveTables` | `perspectiveName`, `tables[].tableName` | – |
| `AddColumns`, `GetColumns`, `RemoveColumns` | `perspectiveName`, `columns[]` with `tableName`, `columnName` | – |
| `AddMeasures`, `GetMeasures`, `RemoveMeasures` | `perspectiveName`, `measures[]` with `tableName`, `measureName` | – |
| `AddHierarchies`, `GetHierarchies`, `RemoveHierarchies` | `perspectiveName`, `hierarchies[]` with `tableName`, `hierarchyName` | – |
| `Help` | – | – |

- `operation` is case-insensitive; keys are camelCase as shown (a `"Operation"` key is refused by the gateway). `connectionName` is optional everywhere.
- The perspective is named by `perspectiveName` for member operations, by `filter.perspectiveName` for the `List…` member operations, and by `definitions`/`references`/`renameDefinitions` for the perspective itself.
- A table must be in the perspective before its columns, measures or hierarchies can be added.
- `options`: default `{"continueOnError":false,"useTransaction":true}`: one failure rolls back the batch.

Errors:
- `Missing required parameters for AddTables operation: PerspectiveName`
- `Filter.TableName is required for ListColumns operation`
- `Error adding measure: Table 'Sales' not found in perspective '<p>'`
