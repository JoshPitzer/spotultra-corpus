The operation to run and its fields. Item fields are lists, even for one item; each item names its `tableName` and hierarchy.

```json
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"user_hierarchy_operations","arguments":{"request":{"operation":"List","filter":{"tableNames":["Date"]}}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"user_hierarchy_operations","arguments":{"request":{"operation":"Get","references":[{"tableName":"Date","hierarchyName":"Calendar"}]}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"user_hierarchy_operations","arguments":{"request":{"operation":"Create","definitions":[{"tableName":"Date","name":"Calendar","levels":[{"name":"Year","columnName":"Year"},{"name":"Month","columnName":"Month"}]}]}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"user_hierarchy_operations","arguments":{"request":{"operation":"AddLevels","levelDefinitions":[{"tableName":"Date","hierarchyName":"Calendar","name":"Day","columnName":"Date","ordinal":2}]}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"user_hierarchy_operations","arguments":{"request":{"operation":"ReorderLevels","reorderLevelsDefinitions":[{"tableName":"Date","hierarchyName":"Calendar","levelNamesInOrder":["Year","Month","Day"]}]}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"user_hierarchy_operations","arguments":{"request":{"operation":"RenameLevels","levelRenameDefinitions":[{"tableName":"Date","hierarchyName":"Calendar","currentLevelName":"Day","newLevelName":"Date"}]}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"user_hierarchy_operations","arguments":{"request":{"operation":"RemoveLevels","levelReferences":[{"tableName":"Date","hierarchyName":"Calendar","levelName":"Month"}]}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"user_hierarchy_operations","arguments":{"request":{"operation":"ExportTMDL","references":[{"tableName":"Date","hierarchyName":"Calendar"}],"tmdlExportOptions":{"serializationOptions":{"includeChildren":true}}}}}
```

| `operation` | Required | Optional |
|---|---|---|
| `List` | – | `filter.tableNames`, `filter.displayFolders`, `filter.maxResults` |
| `Get` | `references[]` with `tableName`, `hierarchyName` | – |
| `GetColumns` | `references[]` with `tableName`, `hierarchyName` | – |
| `Create` | `definitions[]` with `tableName`, `name`, `levels[]` (`name`, `columnName`) | `description`, `displayFolder`, `isHidden`, `hideMembers`, `levels[].ordinal` |
| `Update` | `definitions[]` with `tableName`, `name` | `description`, `displayFolder`, `isHidden`, `hideMembers` |
| `Rename` | `renameDefinitions[]` with `tableName`, `currentName`, `newName` | – |
| `Delete` | `references[]` with `tableName`, `hierarchyName` | `shouldCascadeDelete` (default false) |
| `AddLevels` | `levelDefinitions[]` with `tableName`, `hierarchyName`, `name`, `columnName`, `ordinal` | `description` |
| `UpdateLevels` | `levelDefinitions[]` with `tableName`, `hierarchyName`, `name` | `columnName`, `ordinal`, `description` |
| `RenameLevels` | `levelRenameDefinitions[]` with `tableName`, `hierarchyName`, `currentLevelName`, `newLevelName` | – |
| `RemoveLevels` | `levelReferences[]` with `tableName`, `hierarchyName`, `levelName` | – |
| `ReorderLevels` | `reorderLevelsDefinitions[]` with `tableName`, `hierarchyName`, `levelNamesInOrder` (every level) | – |
| `ExportTMDL` | `references` (one) | `tmdlExportOptions` (levels only with `includeChildren: true`) |
| `Help` | – | – |

- `operation` is case-insensitive; keys are camelCase as shown (a `"Operation"` key is refused by the gateway). `connectionName` is optional everywhere.
- `ordinal` is 0-based. In `Create` it follows the list order; in `AddLevels` give it (the next free number).
- `options`: default `{"continueOnError":false,"useTransaction":true}`: one failure rolls back the batch.

Errors:
- `AddLevels` without `ordinal`: `Transaction commit failed. 1 levels were prepared in memory but no changes were saved to the server.`, warning `The level '<name>' of hierarchy '<h>' in table '<t>' has an invalid index '-1'.`
- `Level '<name>' not found in hierarchy '<h>'`
