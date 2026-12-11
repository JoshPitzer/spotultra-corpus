The folder to create, relative to the item root. Missing parents are created.

```json
{"mode":"call","server_id":"microsoft/onelake","tool":"onelake_create_directory","arguments":{"path":"Files/raw/2026"},"context":{"workspaceId":"<workspace id>","itemId":"<item id>"}}
```

- An existing folder is left as it is, and the reply is still success.

Error "A conflict occurred.": a segment of `path` is a file.
