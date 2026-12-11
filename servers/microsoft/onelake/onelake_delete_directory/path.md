The folder to delete, relative to the item root.

```json
{"mode":"call","server_id":"microsoft/onelake","tool":"onelake_delete_directory","arguments":{"path":"Files/raw/empty"},"context":{"workspaceId":"<workspace id>","itemId":"<item id>"}}
{"mode":"call","server_id":"microsoft/onelake","tool":"onelake_delete_directory","arguments":{"path":"Files/raw/2025","recursive":true},"context":{"workspaceId":"<workspace id>","itemId":"<item id>"}}
```

- List it first with `onelake_list_files` `recursive: true` so the person knows what goes.

Error "The requested path or resource was not found.": no such folder.
