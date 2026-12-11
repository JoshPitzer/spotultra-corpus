`displayName` (required) and `parentFolderId` (optional; omit for the workspace root).

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"create_folder","arguments":{"WorkspaceId":"<workspace id>","Details":{"displayName":"Finance"}}}
{"mode":"call","server_id":"microsoft/fabric-core","tool":"create_folder","arguments":{"WorkspaceId":"<workspace id>","Details":{"displayName":"Q1","parentFolderId":"<folder id>"}}}
```

- `displayName` must be unique among its sibling folders; `/` is not allowed.
- `parentFolderId`: a `list_folders` `value[].id` in the same workspace.

Errors:
- `errorCode: FolderDisplayNameAlreadyInUse`: a sibling folder has that name.
- `errorCode: InvalidFolderDisplayName`, `moreDetails[].message` names the bad character and offset.
- `errorCode: FolderNotFound`: `parentFolderId` is not a folder of this workspace.
