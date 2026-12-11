`{"displayName":"<new name>"}` (required).

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"update_folder","arguments":{"WorkspaceId":"<workspace id>","FolderId":"<folder id>","Details":{"displayName":"Finance 2026"}}}
```

- Same name rules as `create_folder`: unique among siblings, no `/`.

Error `errorCode: InvalidInput`, "The DisplayName field is required.": `displayName` was empty.
