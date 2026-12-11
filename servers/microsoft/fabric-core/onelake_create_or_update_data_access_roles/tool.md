Replaces the whole set of a lakehouse's data access roles with the list sent. To add, change or delete one role use `onelake_create_or_update_single_data_access_role` or `onelake_delete_data_access_role`.

Changes who can read data, immediately. Microsoft says roles left out are replaced: first read every role with `onelake_list_data_access_roles` and send all you keep. Get the person's agreement first; check with `DryRun` `true`.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"onelake_create_or_update_data_access_roles","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<lakehouse id>","Details":{"value":[{"name":"DefaultReader","decisionRules":[{"effect":"Permit","permission":[{"attributeName":"Action","attributeValueIncludedIn":["Read"]},{"attributeName":"Path","attributeValueIncludedIn":["*"]}]}],"members":{"fabricItemMembers":[{"sourcePath":"<workspace id>/<lakehouse id>","itemAccess":["ReadAll"]}]}},{"name":"Sales","decisionRules":[{"effect":"Permit","permission":[{"attributeName":"Path","attributeValueIncludedIn":["Files/sales"]},{"attributeName":"Action","attributeValueIncludedIn":["Read"]}]}],"members":{}}]}}}
```

## Parameters

Required: `WorkspaceId`, `ItemId`, `Details`.

| Parameter | Use it when | Example |
|---|---|---|
| `WorkspaceId` | Always: the item's workspace. | `"<workspace id>"` |
| `ItemId` | Always: the lakehouse. | `"<lakehouse id>"` |
| `DryRun` | `true`: validate only, change nothing. | `true` |
| `Details` | Always: every role to keep. | `{"value":[{"name":"Sales","decisionRules":[...],"members":{}}]}` |

## Reply → next call

| Reply shows | Do |
|---|---|
| Only `RequestId` and `Date` text, no error | Done (or valid, with `DryRun`). Confirm with `onelake_list_data_access_roles`. |
| `RequestBodyValidationFailed`, `PolicyValidationError` | Nothing changed: fix the role the message names. |
