The operation to run and its fields. Item fields are lists, even for one item.

```json
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"security_role_operations","arguments":{"request":{"operation":"List"}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"security_role_operations","arguments":{"request":{"operation":"Get","references":[{"name":"East only"}]}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"security_role_operations","arguments":{"request":{"operation":"Create","definitions":[{"name":"East only","modelPermission":"Read","description":"East region"}]}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"security_role_operations","arguments":{"request":{"operation":"CreatePermissions","permissionDefinitions":[{"roleName":"East only","tableName":"Sales","filterExpression":"Sales[Region] = \"East\""}]}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"security_role_operations","arguments":{"request":{"operation":"ListPermissions","permissionFilter":{"roleName":"East only"}}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"security_role_operations","arguments":{"request":{"operation":"GetEffectivePermissions","references":[{"name":"East only"}]}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"security_role_operations","arguments":{"request":{"operation":"DeletePermissions","permissionReferences":[{"roleName":"East only","tableName":"Sales"}]}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"security_role_operations","arguments":{"request":{"operation":"ExportTMDL","references":[{"name":"East only"}],"tmdlExportOptions":{"serializationOptions":{"includeChildren":true}}}}}
```

| `operation` | Required | Optional |
|---|---|---|
| `List` | – | – |
| `Get` | `references[].name` | – |
| `Create` | `definitions[]` with `name`, `modelPermission` | `description`, `annotations` |
| `Update` | `definitions[].name` | `modelPermission`, `description` |
| `Rename` | `renameDefinitions[]` with `currentName`, `newName` | – |
| `Delete` | `references[].name` | – |
| `CreatePermissions`, `UpdatePermissions` | `permissionDefinitions[]` with `roleName`, `tableName`, `filterExpression` (DAX, true for visible rows) | `metadataPermission` |
| `GetPermissions`, `DeletePermissions` | `permissionReferences[]` with `roleName`, `tableName` | – |
| `ListPermissions` | `permissionFilter.roleName` | `permissionFilter.maxResults` |
| `GetEffectivePermissions` | `references[].name` | – |
| `ExportTMDL` | `references` (one) | `tmdlExportOptions` (filters only with `includeChildren: true`) |
| `ExportTMSL` | – | Refused for roles: use `ExportTMDL`. |
| `Help` | – | – |

- `operation` is case-insensitive; keys are camelCase as shown (a `"Operation"` key is refused by the gateway). `connectionName` is optional everywhere.
- `modelPermission`: `None`, `Read`, `ReadRefresh`, `Refresh`, `Administrator`.
- `options`: default `{"continueOnError":false,"useTransaction":true}`: one failure rolls back the batch.

Errors:
- `Invalid ModelPermission 'Bogus'. Valid values are: None, Read, ReadRefresh, Refresh, Administrator`
- `ExportTMSL`: `TMSL operations are not supported for object type 'ModelRole'. ... Use ExportTMDL instead for this object type.`
