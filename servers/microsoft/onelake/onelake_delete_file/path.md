The file to delete, relative to the item root, as `onelake_list_files` shows it without the `<item id>/` prefix.

```json
{"mode":"call","server_id":"microsoft/onelake","tool":"onelake_delete_file","arguments":{"path":"Files/raw/old.csv"},"context":{"workspaceId":"<workspace id>","itemId":"<item id>"}}
{"mode":"call","server_id":"microsoft/onelake","tool":"onelake_delete_file","arguments":{"path":"Files/raw/empty_folder"},"context":{"workspaceId":"<workspace id>","itemId":"<item id>"}}
```

- An empty folder path is deleted too.

Error `arguments_invalid` "must have required property 'path'": nothing was sent. "The requested path or resource was not found.": no such file.
