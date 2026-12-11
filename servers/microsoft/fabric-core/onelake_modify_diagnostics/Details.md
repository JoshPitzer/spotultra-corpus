`status` (`Enabled` or `Disabled`, required) and `destination`, the lakehouse that receives the logs.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"onelake_modify_diagnostics","arguments":{"WorkspaceId":"<workspace id>","Details":{"status":"Enabled","destination":{"type":"Lakehouse","lakehouse":{"referenceType":"ById","workspaceId":"<workspace id>","itemId":"<lakehouse id>"}}}}}
{"mode":"call","server_id":"microsoft/fabric-core","tool":"onelake_modify_diagnostics","arguments":{"WorkspaceId":"<workspace id>","Details":{"status":"Enabled"}}}
{"mode":"call","server_id":"microsoft/fabric-core","tool":"onelake_modify_diagnostics","arguments":{"WorkspaceId":"<workspace id>","Details":{"status":"Disabled"}}}
```

- `destination`: `{"type":"Lakehouse","lakehouse":{"referenceType":"ById","workspaceId":"<id>","itemId":"<id>"}}`. The lakehouse can be in the same workspace.
- The destination is stored: later `Enabled` without `destination` reuses it, and it stays listed after `Disabled`.
- `Disabled`: send no `destination`.
- `referenceType` `ByVariable` (variable library reference) exists in the REST API: not verified live.

Errors:
- `BadRequestMyFolder` (empty message): no stored destination; send one.
- `InvalidInput` `Diagnostics are being disabled, but destination information was still provided.`
- `EntityNotFound`, `ArtifactNotFound`: destination lakehouse not found.
- `status` other than `Enabled`/`Disabled`: gateway `arguments_invalid`, rule `enum`.
