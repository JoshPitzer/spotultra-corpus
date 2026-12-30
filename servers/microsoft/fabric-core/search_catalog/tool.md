Searches items and workspaces you can access, across all workspaces, by name, description and workspace name. Each result has `id`, `type`, `displayName`, `description`, `catalogEntryType` (`FabricItem` or `Workspace`) and, for items, `hierarchy.workspace` (`id`, `displayName`). Use it to find items when you do not know their workspace; when a named item feeds a REST operation, `spotultra/api-operations` `operation_plan` finds it by its exact name, with `match` on `displayName`; within one known workspace `list_items` is exact.

Matching is ranked and loose: best matches come first, followed by weaker ones. Check `displayName` and `hierarchy.workspace` before using a result.

```json
{"server_id":"microsoft/fabric-core","tool":"search_catalog","arguments":{"search":"Sales","filter":"Type eq 'SemanticModel'","pageSize":10}}
```

## Parameters

Required: `search`.

| Parameter | Use it when | Example |
|---|---|---|
| `search` | Always; `""` matches everything. | `"Sales"` |
| `filter` | Only some types. | `"Type eq 'Report' or Type eq 'SemanticModel'"` |
| `pageSize` | Fewer or more than 50 results. | `10` |
| `continuationToken` | Fetching the next page. | `"<continuationToken>"` |

## Reply → next call

| Reply shows | Do |
|---|---|
| `value` `{columns, rows}` | One row for each result; an empty cell is a field that result does not have. A field beside `columns` holds for every row. A number in the `hierarchy` cell is a key of `keyed.hierarchy`, which holds that workspace. A short reply can come as a list with the same fields. Use `id` (and `hierarchy.workspace.id` as `WorkspaceId`) with the item tools. |
| `continuationToken` | More results exist: call again with it and `search: ""`. |
| `isError: true` with `errorCode` | Read `message`; the parameter files list the codes. |
