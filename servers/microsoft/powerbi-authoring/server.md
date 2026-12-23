Changes Power BI semantic models in Fabric: tables, columns, measures, relationships, hierarchies, calculation groups, security roles, perspectives, cultures and translations, Power Query expressions and parameters, partitions, DAX functions and refreshes; also creates models and runs DAX. No `context`. Writes are saved to the model in the service at once: get the person's agreement first.

Use instead: `microsoft/powerbi` or `microsoft/fabric-iq` to only read or query a model; `microsoft/fabric-core` to copy or replace a whole model definition.

Needs the tenant setting "Users can use the Power BI Model Context Protocol server endpoint (preview)", which a Fabric administrator enables; without it every tool is refused.

## Steps

1. Connect: `connection_operations` `{"request":{"operation":"ConnectFabric","workspaceId":"<workspace id>","semanticModelId":"<semantic model id>"}}`. Find both IDs with `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'SemanticModel'"}`: `value[].id` and `value[].hierarchy.workspace.id`.
2. Call the other tools: they use the last connection unless `connectionName` is given.
3. "No connectionName provided and no last used connection available" or "Connection '<name>' not found": the gateway dropped the session. Connect again.

## Tools

Each takes one parameter, `request`, with an `operation`.

| Tool | Use it for |
|---|---|
| `connection_operations` | Opening, listing and closing connections. |
| `database_operations` | Creating models, listing a workspace's models, database properties, whole-model TMDL/TMSL export. |
| `model_operations` | Model properties, statistics, TMDL, verified answers, data refresh. |
| `table_operations` | Tables, field parameters, date tables, table refresh. |
| `column_operations` | Data and calculated columns. |
| `measure_operations` | Measures. |
| `relationship_operations` | Relationships. |
| `user_hierarchy_operations` | Hierarchies and levels. |
| `calculation_group_operations` | Calculation groups and items. |
| `function_operations` | DAX user-defined functions. |
| `calendar_operations` | Calendars on a date table. |
| `partition_operations` | Partitions and their refresh. |
| `named_expression_operations` | Power Query expressions and parameters. |
| `query_group_operations` | Power Query folders. |
| `security_role_operations` | Roles and row-level filters (not members). |
| `perspective_operations` | Perspectives and their members. |
| `culture_operations` | Cultures. |
| `object_translation_operations` | Translations. |
| `dax_query_operations` | Running or validating DAX, also as a role or user. |

## Tool parameters

For a tool's full details, call `spotultra_search` with `{"mode":"servers","server_id":"microsoft/powerbi-authoring","tool":"<tool name>"}`.

- `database_operations`: `request`
- `named_expression_operations`: `request`
- `measure_operations`: `request`
- `object_translation_operations`: `request`
- `dax_query_operations`: `request`
- `perspective_operations`: `request`
- `column_operations`: `request`
- `user_hierarchy_operations`: `request`
- `calculation_group_operations`: `request`
- `security_role_operations`: `request`
- `table_operations`: `request`
- `calendar_operations`: `request`
- `relationship_operations`: `request`
- `model_operations`: `request`
- `culture_operations`: `request`
- `query_group_operations`: `request`
- `function_operations`: `request`
- `connection_operations`: `request`
- `partition_operations`: `request`

## Across tools

- The key is `operation`, lowercase: Microsoft's `Help` examples use `"Operation"`, which the gateway refuses.
- A batch rolls back entirely on one failure unless `useTransaction` is `false` (with `continueOnError` `true`).
- A successful write returns empty `content`.
- To create a model use `database_operations` `Create`: `model_operations` `Create` is not implemented.
