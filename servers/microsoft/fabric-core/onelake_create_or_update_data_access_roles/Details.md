`value`: every role the item should have after the call.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"onelake_create_or_update_data_access_roles","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<lakehouse id>","Details":{"value":[{"name":"DefaultReader","decisionRules":[{"effect":"Permit","permission":[{"attributeName":"Action","attributeValueIncludedIn":["Read"]},{"attributeName":"Path","attributeValueIncludedIn":["*"]}]}],"members":{"fabricItemMembers":[{"sourcePath":"<workspace id>/<lakehouse id>","itemAccess":["ReadAll"]}]}},{"name":"Sales","decisionRules":[{"effect":"Permit","permission":[{"attributeName":"Path","attributeValueIncludedIn":["Files/sales"]},{"attributeName":"Action","attributeValueIncludedIn":["Read"]}]}],"members":{}}]}}}
```

- Each role: `name`, `decisionRules`, `members` (all three required by the service).
- Copy roles you keep from `onelake_list_data_access_roles`: `name`, `decisionRules`, `members` (leave out `id`, `etag`).
- `decisionRules` and `name` rules: as in `onelake_create_or_update_single_data_access_role` `Details`.
- `members`: `{}` (none), `fabricItemMembers`, `microsoftEntraMembers` (`tenantId`, `objectId`): shapes as in `onelake_create_or_update_single_data_access_role` `Details`. Adding people grants them access: only with the person's agreement. `microsoftEntraMembers` was verified through the single-role tool, not this one.

Errors:
- `PolicyValidationError` `Required property 'members' not found in JSON. Path 'value[0]' ...`
- `RequestBodyValidationFailed` `Request body validation failed for the following role(s): Role: '<name>'. Reason: Role has invalid name. ...`
