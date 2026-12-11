The destination file path, relative to the item root. It need not exist; nothing is created.

```json
{"mode":"call","server_id":"microsoft/onelake","tool":"onelake_get_upload_instructions","arguments":{"path":"Files/raw/sales.csv"},"context":{"workspaceId":"<workspace id>","itemId":"<item id>"}}
```

- The commands use the file name of `path` as the local file name (`./sales.csv`).
