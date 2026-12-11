The fields to change: `displayName` and/or `description`. Fields left out keep their value.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"update_workspace","arguments":{"WorkspaceId":"<workspace id>","Details":{"displayName":"Sales Analytics v2"}}}
{"mode":"call","server_id":"microsoft/fabric-core","tool":"update_workspace","arguments":{"WorkspaceId":"<workspace id>","Details":{"description":""}}}
```

- `description: ""` clears the description.
- `{}` succeeds and changes nothing.

Error `errorCode: WorkspaceNameAlreadyExists`: another workspace has that `displayName`.
