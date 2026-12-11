The fields to change: `displayName` and/or `description`. Fields left out keep their value.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"update_item","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<item id>","Details":{"displayName":"Sales v2"}}}
{"mode":"call","server_id":"microsoft/fabric-core","tool":"update_item","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<item id>","Details":{"displayName":"Sales v2","description":"Monthly sales"}}}
```

- The name must be unused by items of the same type; another type may share it.

Error `errorCode: InvalidInput`, "UpdateArtifactRequest should have at least one valid field to update": `Details` was `{}`.
