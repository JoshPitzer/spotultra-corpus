The role: `name`, `decisionRules`, `members` (required by the service), optional `kind` (`Policy`, the default).

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"onelake_create_or_update_single_data_access_role","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<lakehouse id>","Details":{"name":"Sales","decisionRules":[{"effect":"Permit","permission":[{"attributeName":"Path","attributeValueIncludedIn":["Files/sales"]},{"attributeName":"Action","attributeValueIncludedIn":["Read"]}]}],"members":{}}}}
{"mode":"call","server_id":"microsoft/fabric-core","tool":"onelake_create_or_update_single_data_access_role","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<lakehouse id>","Details":{"name":"AllTables","decisionRules":[{"effect":"Permit","permission":[{"attributeName":"Path","attributeValueIncludedIn":["Tables/sales","Tables/orders"]},{"attributeName":"Action","attributeValueIncludedIn":["Read"]}]}],"members":{}}}}
{"mode":"call","server_id":"microsoft/fabric-core","tool":"onelake_create_or_update_single_data_access_role","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<lakehouse id>","Details":{"name":"Sales","decisionRules":[{"effect":"Permit","permission":[{"attributeName":"Path","attributeValueIncludedIn":["Files/sales"]},{"attributeName":"Action","attributeValueIncludedIn":["Read"]}]}],"members":{"microsoftEntraMembers":[{"tenantId":"<tenant id>","objectId":"<user object id>"}]}}}}
```

- `name`: starts with a letter; letters and digits only (no `_` or spaces).
- `decisionRules[]`: `effect` `Permit` and `permission` with exactly two entries: `Path` (folders, e.g. `Files/sales`, or `*`) and `Action` (`Read` or `ReadWrite`). Paths that do not exist yet are accepted.
- `members` `{}`: no members.
- `members.microsoftEntraMembers[]`: `tenantId` and `objectId` (Entra object ID of a user; find it with `spotultra/api-operations` `microsoft-graph/1`). Adding people grants them access: only with the person's agreement.
- `members.fabricItemMembers[]`: `sourcePath` `<workspace id>/<item id>` and `itemAccess` (e.g. `["ReadAll"]`), as in `DefaultReader`. Sent live only through `onelake_create_or_update_data_access_roles`.

Errors:
- `PolicyValidationError` `Required property 'members' not found in JSON.`
- `PolicyValidationError` `Required property 'tenantId' not found in JSON. Path 'members.microsoftEntraMembers[0]' ...`
- `RequestBodyValidationFailed` `Role: '<name>'. Reason: Role has invalid name. A role name must start with a letter and should only contain numbers and letters.`
- `PolicyValidationError` `Array 'permission' must have 2 elements. ...; Action attributePredicate is missing in permission.`
- `InvalidObjectInPermissionsScope` `Unsupported permission 'Write' provided. Allowed permissions: Read, ReadWrite.`
