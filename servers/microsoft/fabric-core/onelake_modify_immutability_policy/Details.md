`scope` and `retentionDays`, both required.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"onelake_modify_immutability_policy","arguments":{"WorkspaceId":"<workspace id>","Details":{"scope":"DiagnosticLogs","retentionDays":30}}}
```

- `scope`: only `DiagnosticLogs`.
- `retentionDays`: integer, at least 1.
- Not verified live: errors unknown.
