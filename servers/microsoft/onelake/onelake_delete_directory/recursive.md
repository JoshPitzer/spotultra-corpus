`true` deletes the folder and all its contents. Default `false` deletes only an empty folder.

```json
{"mode":"call","server_id":"microsoft/onelake","tool":"onelake_delete_directory","arguments":{"path":"Files/raw/2025","recursive":true},"context":{"workspaceId":"<workspace id>","itemId":"<item id>"}}
```

Error "A conflict occurred.": the folder is not empty and `recursive` is `false`.
