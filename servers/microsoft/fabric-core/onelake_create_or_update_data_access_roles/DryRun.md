`true` validates the roles without saving them. Default `false`.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"onelake_create_or_update_data_access_roles","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<lakehouse id>","Details":{"value":[{"name":"DefaultReader","decisionRules":[{"effect":"Permit","permission":[{"attributeName":"Action","attributeValueIncludedIn":["Read"]},{"attributeName":"Path","attributeValueIncludedIn":["*"]}]}],"members":{"fabricItemMembers":[{"sourcePath":"<workspace id>/<lakehouse id>","itemAccess":["ReadAll"]}]}},{"name":"Sales","decisionRules":[{"effect":"Permit","permission":[{"attributeName":"Path","attributeValueIncludedIn":["Files/sales"]},{"attributeName":"Action","attributeValueIncludedIn":["Read"]}]}],"members":{}}]},"DryRun":true}}
```

- Success gives the same empty reply as a real call, and nothing changes.
- Invalid roles return the same errors as a real call.
