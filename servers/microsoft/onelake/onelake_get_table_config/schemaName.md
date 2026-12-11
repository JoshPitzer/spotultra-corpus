The table's schema. Default `dbo`.

```json
{"mode":"call","server_id":"microsoft/onelake","tool":"onelake_get_table_config","arguments":{"tableName":"sales","schemaName":"finance"},"context":{"workspaceId":"<workspace id>","itemId":"<item id>"}}
```

- Omit for a Warehouse `dbo` table and for a lakehouse without schemas (its tables are in `dbo`).

Error "The requested path or resource was not found.": the table is not in that schema.
