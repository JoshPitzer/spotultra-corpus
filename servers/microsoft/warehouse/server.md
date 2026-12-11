Runs T-SQL on a Fabric Warehouse, a Lakehouse, or a Lakehouse's SQL analytics endpoint, with one tool: `execute_query`. No `context`: the tool takes the item's `workspaceId` and `itemId`.

Use instead: `microsoft/eventhouse` for KQL databases; `microsoft/powerbi` for semantic models. `microsoft/warehouse-item` is the same tool with a required `context`: prefer this server.

Needs `Item.ReadWrite.All` and `Item.Execute.All` when signed in with the user's own Entra app.

## Across tools

- Find the item: `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'Warehouse'"}` (or `'Lakehouse'`) gives `value[].id` and `value[].hierarchy.workspace.id`.
- Statements run at once: a Warehouse runs DDL and DML; a Lakehouse SQL analytics endpoint refuses `CREATE TABLE`. Get the person's agreement before a write.
- Only the first result set comes back, as CSV; there is no affected-row count.
