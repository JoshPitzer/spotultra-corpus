The operation to run and its fields. Item fields are lists, even for one item.

```json
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"calendar_operations","arguments":{"request":{"operation":"List"}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"calendar_operations","arguments":{"request":{"operation":"Get","references":[{"name":"Fiscal","tableName":"Date"}]}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"calendar_operations","arguments":{"request":{"operation":"Create","definitions":[{"name":"Fiscal","tableName":"Date","initialColumnGroups":[{"groupType":"TimeUnitAssociation","timeUnitAssociation":{"timeUnit":"Date","primaryColumnName":"Date"}}]}]}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"calendar_operations","arguments":{"request":{"operation":"CreateColumnGroups","columnGroupDefinitions":[{"calendarName":"Fiscal","groupType":"TimeUnitAssociation","timeUnit":"MonthOfYear","timeUnitAssociation":{"timeUnit":"MonthOfYear","primaryColumnName":"Month"}}]}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"calendar_operations","arguments":{"request":{"operation":"CreateColumnGroups","columnGroupDefinitions":[{"calendarName":"Fiscal","groupType":"TimeRelated","timeRelatedGroup":{"columns":["Holiday"]}}]}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"calendar_operations","arguments":{"request":{"operation":"ListColumnGroups","columnGroupFilter":{"calendarName":"Fiscal"}}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"calendar_operations","arguments":{"request":{"operation":"DeleteColumnGroups","columnGroupDefinitions":[{"calendarName":"Fiscal","groupType":"TimeUnitAssociation","timeUnit":"MonthOfYear"}]}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"calendar_operations","arguments":{"request":{"operation":"Delete","references":[{"name":"Fiscal","tableName":"Date"}]}}}
```

| `operation` | Required | Optional |
|---|---|---|
| `List` | – | `filter.tableName`, `filter.maxResults` |
| `Get`, `Delete`, `ExportTMDL` | `references[]` with `name`, `tableName` (the gateway requires both) | `tmdlExportOptions` (groups only with `includeChildren: true`) |
| `Create` | `definitions[]` with `name`, `tableName` | `initialColumnGroups`, `description` |
| `Update` | `definitions[]` with `name`, `tableName` | `description` (groups are not changed here) |
| `Rename` | `renameDefinitions[]` with `currentName`, `newName` | `tableName` |
| `ListColumnGroups` | `columnGroupFilter.calendarName` | `columnGroupFilter.tableName` |
| `CreateColumnGroups`, `UpdateColumnGroups` | `columnGroupDefinitions[]` with `calendarName`, `groupType`, and the group (below) | `tableName` |
| `GetColumnGroups`, `DeleteColumnGroups` | `columnGroupDefinitions[]` with `calendarName`, `groupType`, and `timeUnit` for `TimeUnitAssociation` | – |
| `Help` | – | – |

- `operation` is case-insensitive; keys are camelCase as shown (a `"Operation"` key is refused by the gateway). `connectionName` is optional everywhere.
- A group is `groupType` `TimeUnitAssociation` with `timeUnitAssociation` `{"timeUnit","primaryColumnName","associatedColumns"}` (and `timeUnit` at the item level for column-group operations), or `TimeRelated` with `timeRelatedGroup.columns`.
- `timeUnit`: `Year`, `Semester`, `Quarter`, `Month`, `Week`, `Date`, or compound forms such as `MonthOfYear`, `DayOfWeek`.
- One column may appear only once per calendar (primary, associated or time-related).

Errors:
- `references` without `tableName`: gateway `arguments_invalid`, `must have required property 'tableName'`.
- Column used twice: `Transaction commit failed`, warning `... a column cannot be associated by a Calendar object more than once in the same calendar.`
