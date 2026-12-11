The same `execute_query` as `microsoft/warehouse`, with a required `context`. Prefer `microsoft/warehouse`.

The query runs on `arguments.itemId`, not on `context.itemId`; `context` must be an existing item you can open. Give the same `workspaceId` and `itemId` in both.

Needs `Item.ReadWrite.All` and `Item.Execute.All` when signed in with the user's own Entra app.
