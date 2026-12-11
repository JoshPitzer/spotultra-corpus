What happens when a role with that name exists: `Abort` (default) or `Overwrite`.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"onelake_create_or_update_single_data_access_role","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<lakehouse id>","Details":{"name":"Sales","decisionRules":[{"effect":"Permit","permission":[{"attributeName":"Path","attributeValueIncludedIn":["Files/sales"]},{"attributeName":"Action","attributeValueIncludedIn":["Read"]}]}],"members":{}}}}
{"mode":"call","server_id":"microsoft/fabric-core","tool":"onelake_create_or_update_single_data_access_role","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<lakehouse id>","Details":{"name":"Sales","decisionRules":[{"effect":"Permit","permission":[{"attributeName":"Path","attributeValueIncludedIn":["Files/sales"]},{"attributeName":"Action","attributeValueIncludedIn":["Read"]}]}],"members":{}},"DataAccessRoleConflictPolicy":"Overwrite"}}
```

- Omitted acts as `Abort`: an existing role is not updated.
- `Overwrite` replaces the role's rules and members with `Details`.

Error `EntityConflict`, `OneSecurityDuplicateRoleName`, `Role '<name>' is already present`.
