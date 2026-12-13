The operation to run and its fields. Item fields are lists, even for one item.

```json
{"server_id":"microsoft/powerbi-authoring","tool":"calculation_group_operations","arguments":{"request":{"operation":"ListGroups"}}}
{"server_id":"microsoft/powerbi-authoring","tool":"calculation_group_operations","arguments":{"request":{"operation":"GetGroup","groupReferences":[{"name":"Scale"}]}}}
{"server_id":"microsoft/powerbi-authoring","tool":"calculation_group_operations","arguments":{"request":{"operation":"CreateGroup","groupDefinitions":[{"name":"Scale","precedence":1,"calculationItems":[{"name":"Current","expression":"SELECTEDMEASURE()"}]}]}}}
{"server_id":"microsoft/powerbi-authoring","tool":"calculation_group_operations","arguments":{"request":{"operation":"CreateItems","itemDefinitions":[{"calculationGroupName":"Scale","name":"Half","expression":"SELECTEDMEASURE() / 2","formatStringExpression":"\"0.0\""}]}}}
{"server_id":"microsoft/powerbi-authoring","tool":"calculation_group_operations","arguments":{"request":{"operation":"ListItems","itemFilter":{"calculationGroupName":"Scale"}}}}
{"server_id":"microsoft/powerbi-authoring","tool":"calculation_group_operations","arguments":{"request":{"operation":"ReorderItems","reorderDefinitions":[{"calculationGroupName":"Scale","itemNamesInOrder":["Half","Current"]}]}}}
{"server_id":"microsoft/powerbi-authoring","tool":"calculation_group_operations","arguments":{"request":{"operation":"ExportTMDL","groupReferences":[{"name":"Scale"}],"tmdlExportOptions":{"serializationOptions":{"includeChildren":true}}}}}
```

| `operation` | Required | Optional |
|---|---|---|
| `ListGroups` | – | – |
| `GetGroup`, `DeleteGroup` | `groupReferences[].name` | – |
| `CreateGroup` | `groupDefinitions[]` with `name`, `calculationItems[]` (`name`, `expression`) | `precedence`, `description`, `isHidden`, `noSelectionExpression`, `multipleOrEmptySelectionExpression` |
| `UpdateGroup` | `groupDefinitions[].name` | `precedence`, `description`, `isHidden`, selection expressions (items are not changed here) |
| `RenameGroup` | `renameGroupDefinitions[]` with `currentName`, `newName` | – |
| `ListItems` | `itemFilter.calculationGroupName` | `itemFilter.maxResults` |
| `GetItems`, `DeleteItems` | `itemReferences[]` with `calculationGroupName`, `name` | – |
| `CreateItems`, `UpdateItems` | `itemDefinitions[]` with `calculationGroupName`, `name` (+ `expression` to create) | `expression`, `formatStringExpression` (DAX returning a format string), `description`, `ordinal` |
| `RenameItems` | `renameItemsDefinitions[]` with `calculationGroupName`, `currentName`, `newName` | – |
| `ReorderItems` | `reorderDefinitions[]` with `calculationGroupName`, `itemNamesInOrder` | – |
| `ExportTMDL` | `groupReferences` (one) | `tmdlExportOptions` (items only with `includeChildren: true`) |
| `Help` | – | – |

- `operation` is case-insensitive; keys are camelCase as shown (a `"Operation"` key is refused by the gateway). `connectionName` is optional everywhere.
- Renaming a group renames its table.
- `options`: default `{"continueOnError":false,"useTransaction":true}`.

Errors:
- `Missing required parameters for ListItems operation: ItemFilter`
