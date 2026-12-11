The file to read, relative to the item root.

```json
{"mode":"call","server_id":"microsoft/onelake","tool":"onelake_read_file","arguments":{"path":"Files/raw/regions.csv"},"context":{"workspaceId":"<workspace id>","itemId":"<item id>"}}
{"mode":"call","server_id":"microsoft/onelake","tool":"onelake_read_file","arguments":{"path":"Tables/sales/_delta_log/00000000000000000000.json"},"context":{"workspaceId":"<workspace id>","itemId":"<item id>"}}
```

- A folder path returns empty `Content`, not an error.

Errors: "The requested path or resource was not found." (no such file). `arguments_invalid` "must have required property 'path'": nothing was sent.
