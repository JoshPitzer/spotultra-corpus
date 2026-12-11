Lists a lakehouse's OneLake data access roles with their rules and members. Read it before changing roles: `onelake_create_or_update_data_access_roles` needs every role to keep.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"onelake_list_data_access_roles","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<lakehouse id>"}}
```

## Parameters

Required: `WorkspaceId`, `ItemId`.

| Parameter | Use it when | Example |
|---|---|---|
| `WorkspaceId` | Always: the item's workspace. | `"<workspace id>"` |
| `ItemId` | Always: the lakehouse. | `"<lakehouse id>"` |
| `ContinuationToken` | The previous reply gave a token. | `"<continuationToken>"` |

## Reply → next call

| Reply shows | Do |
|---|---|
| `value[]` of `name`, `id`, `etag`, `kind`, `decisionRules`, `members` | Done. Refer to roles by `name`: `id` and `etag` can change after role writes on the item. |
| `members.microsoftEntraMembers[]` (`tenantId`, `objectId`) | Users or other Entra principals given the role. Names: look up `objectId` with `spotultra/api-operations` `microsoft-graph/1`. |
| `DefaultReader` with `members.fabricItemMembers` | The built-in role for everyone with `ReadAll` on the item. Keep it unless the person says otherwise. |
| `UniversalSecurityFeatureDisabledForArtifactType` | The item type has no data access roles (warehouse gave this). |
| `UniversalSecurityFeatureDisabledForWorkspace` | Not available for this item here (KQL database gave this). |
| `UnknownError`, `An unexpected error occurred while processing the request` | Often a wrong `ItemId`: check it with `list_items`. |
