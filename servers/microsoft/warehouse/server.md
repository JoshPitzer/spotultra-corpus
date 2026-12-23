Runs T-SQL on a Fabric Warehouse, a Lakehouse, or a Lakehouse's SQL analytics endpoint, with one tool: `execute_query`. No `context`: the tool takes the item's `workspaceId` and `itemId`.

`spotultra_query` with `"language":"sql"` runs the same statement through this server, and keeps the whole result so that more of it can be read without running it again.

Use instead: `microsoft/eventhouse` for KQL databases; `microsoft/powerbi` for semantic models. `microsoft/warehouse-item` is the same tool with a required `context`: prefer this server.

Needs `Item.ReadWrite.All` and `Item.Execute.All` when signed in with the user's own Entra app.

## Tool parameters

For a tool's full details, call `spotultra_search` with `{"mode":"servers","server_id":"microsoft/warehouse","tool":"<tool name>"}`.

- `execute_query`: `workspaceId`, `itemId`, `query`

## Across tools

- Find the item: `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'Warehouse'"}` (or `'Lakehouse'`) gives `value[].id` and `value[].hierarchy.workspace.id`.
- Statements run at once: a Warehouse runs DDL and DML; a Lakehouse SQL analytics endpoint refuses `CREATE TABLE`. Get the person's agreement before a write.
- Only the first result set comes back, as CSV; there is no affected-row count.
