The file to download, relative to the item root.

```json
{"mode":"call","server_id":"microsoft/onelake","tool":"onelake_download_file","arguments":{"path":"Files/raw/sales.parquet"},"context":{"workspaceId":"<workspace id>","itemId":"<item id>"}}
{"mode":"call","server_id":"microsoft/onelake","tool":"onelake_download_file","arguments":{"path":"Tables/sales/part-00000.snappy.parquet"},"context":{"workspaceId":"<workspace id>","itemId":"<item id>"}}
```

- Over 4 MB the reply is download instructions instead of content (not tried live).

Error "The requested path or resource was not found.": no such file.
