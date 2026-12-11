The table name alone, as `onelake_get_namespace` lists it.

```json
{"mode":"call","server_id":"microsoft/onelake","tool":"onelake_get_table_config","arguments":{"tableName":"sales"},"context":{"workspaceId":"<workspace id>","itemId":"<item id>"}}
{"mode":"call","server_id":"microsoft/onelake","tool":"onelake_get_table_config","arguments":{"tableName":"sales","schemaName":"finance"},"context":{"workspaceId":"<workspace id>","itemId":"<item id>"}}
```

- Put the schema in `schemaName`, not in the name: `dbo.sales` is not found.

Error "The requested path or resource was not found.": no such table in that schema.
