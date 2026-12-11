Names the Activator item whose rules to list.

```json
{"mode":"call","server_id":"microsoft/activator","tool":"list_rules","arguments":{"listRulesParams":{"artifactId":"<activator id>"}},"context":{"workspaceId":"<workspace id>","itemId":"<activator id>"}}
```

- `artifactId`: required; the same id as `context` `itemId`.
- `workspaceId`: optional and ignored; `context` decides the workspace.
- Error `An error occurred invoking 'list_rules'.` (no reason given): `artifactId` missing or not the `context` item.
- Gateway error `arguments_invalid` "must have required property 'listRulesParams'": send the object, even with only `artifactId`.
