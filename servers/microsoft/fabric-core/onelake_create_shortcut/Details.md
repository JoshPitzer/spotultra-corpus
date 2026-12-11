The shortcut: `name`, the folder `path` it is created in, and its `target`. All three required.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"onelake_create_shortcut","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<lakehouse id>","Details":{"name":"Sales","path":"Files","target":{"oneLake":{"workspaceId":"<workspace id>","itemId":"<target item id>","path":"Tables"}}}}}
{"mode":"call","server_id":"microsoft/fabric-core","tool":"onelake_create_shortcut","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<lakehouse id>","Details":{"name":"Sales","path":"Files/raw/2026","target":{"oneLake":{"workspaceId":"<workspace id>","itemId":"<target item id>","path":"Files/sales"}}}}}
{"mode":"call","server_id":"microsoft/fabric-core","tool":"onelake_create_shortcut","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<lakehouse id>","Details":{"name":"Sales","path":"Tables","target":{"oneLake":{"workspaceId":"<workspace id>","itemId":"<target item id>","path":"Tables"}}}}}
```

- `path`: the parent folder, starting with `Files` or `Tables`. Missing subfolders are created, and stay after the shortcut is deleted.
- `target`: exactly one of `oneLake`, `adlsGen2`, `amazonS3`, `googleCloudStorage`, `s3Compatible`, `dataverse`, `azureBlobStorage`, `oneDriveSharePoint`.
- `target.oneLake`: `workspaceId`, `itemId`, and `path` inside that item (e.g. `Tables`, `Files/sales`). The path must exist. The item can be in the same workspace.
- External targets take `location` (URL), `subpath` and a `connectionId` (Dataverse: `environmentDomain`, `deltaLakeFolder`, `connectionId`). Not verified live.

Errors:
- `Request not allowed for the folder '<x>' under 'Lakehouse' item as per the policy. Users can perform operation only under <Tables, Functions, Files, TableMaintenance, Context, SystemContext> folder.`: `path` must start with `Files` or `Tables`.
- `RequestBodyValidationFailed` `Target path doesn't exist`.
- `RequestBodyValidationFailed` `Request must have exactly one target.`: `target` is empty or has two kinds.
- Gateway `arguments_invalid` (nothing sent): `violations[]` names the `path` and `rule` (`required`, `enum`).
