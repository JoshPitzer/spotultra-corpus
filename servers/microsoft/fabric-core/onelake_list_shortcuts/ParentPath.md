Lists only shortcuts in this folder and its subfolders. Omit for the whole item.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"onelake_list_shortcuts","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<lakehouse id>","ParentPath":"Files"}}
{"mode":"call","server_id":"microsoft/fabric-core","tool":"onelake_list_shortcuts","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<lakehouse id>","ParentPath":"Files/raw"}}
```

- `Files`, `Tables` or a subfolder; no leading `/` needed.
- A folder that does not exist returns `{"value":[]}`, not an error.
