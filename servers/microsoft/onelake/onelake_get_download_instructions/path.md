The file to download, relative to the item root.

```json
{"mode":"call","server_id":"microsoft/onelake","tool":"onelake_get_download_instructions","arguments":{"path":"Files/raw/big.parquet"},"context":{"workspaceId":"<workspace id>","itemId":"<item id>"}}
```

- The file must exist: it is checked and its size returned.

Error "The requested path or resource was not found.": no such file.
