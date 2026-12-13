The file to delete, relative to the item root, as `onelake_blob_list` shows it without the `<item id>/` prefix.

```json
{"server_id":"microsoft/onelake","tool":"onelake_blob_delete","arguments":{"path":"Files/raw/old.csv"},"context":{"workspaceId":"<workspace id>","itemId":"<item id>"}}
```

Errors: "The requested path or resource was not found." (no such file). "A conflict occurred." (a folder with contents).
