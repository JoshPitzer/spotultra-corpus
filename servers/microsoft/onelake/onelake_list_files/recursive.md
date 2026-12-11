`true` lists every file and folder below `path` at any depth; default `false` lists direct children only.

```json
{"mode":"call","server_id":"microsoft/onelake","tool":"onelake_list_files","arguments":{"path":"Files/raw","recursive":true},"context":{"workspaceId":"<workspace id>","itemId":"<item id>"}}
```

- Recursive on `Tables` includes Delta internals (`_delta_log/*.json`, data files).
- There is no limit or paging input: keep `path` narrow.
