The workspace (GUID) whose OneLake data gets the policy.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"onelake_modify_immutability_policy","arguments":{"WorkspaceId":"<workspace id>","Details":{"scope":"DiagnosticLogs","retentionDays":30}}}
```

- Find it: `list_workspaces` gives `value[].id`; `search_catalog` gives an item's `value[].hierarchy.workspace.id`.
- GUID only; no gateway `context` on fabric-core.
- Not verified live.
