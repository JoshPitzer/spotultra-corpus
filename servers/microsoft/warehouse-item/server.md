The same `execute_query` as `microsoft/warehouse`, with a required `context`. Prefer `microsoft/warehouse`.

`spotultra_query` with `"language":"sql"` runs a statement on the same items, with no `context`.

The query runs on `arguments.itemId`, not on `context.itemId`; `context` must be an existing item you can open. Give the same `workspaceId` and `itemId` in both.

Needs `Item.ReadWrite.All` and `Item.Execute.All` when signed in with the user's own Entra app.

## Tool parameters

For a tool's full details, call `spotultra_search` with `{"mode":"servers","server_id":"microsoft/warehouse-item","tool":"<tool name>"}`.

- `execute_query`: `workspaceId`, `itemId`, `query`
