The item's workspace (GUID).

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"onelake_create_or_update_data_access_roles","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<lakehouse id>","Details":{"value":[{"name":"DefaultReader","decisionRules":[{"effect":"Permit","permission":[{"attributeName":"Action","attributeValueIncludedIn":["Read"]},{"attributeName":"Path","attributeValueIncludedIn":["*"]}]}],"members":{"fabricItemMembers":[{"sourcePath":"<workspace id>/<lakehouse id>","itemAccess":["ReadAll"]}]}},{"name":"Sales","decisionRules":[{"effect":"Permit","permission":[{"attributeName":"Path","attributeValueIncludedIn":["Files/sales"]},{"attributeName":"Action","attributeValueIncludedIn":["Read"]}]}],"members":{}}]}}}
```

- Find it: `list_workspaces` gives `value[].id`; `search_catalog` gives an item's `value[].hierarchy.workspace.id`.
- GUID only; no gateway `context` on fabric-core.
