The operation to run and its fields.

```json
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"dax_query_operations","arguments":{"request":{"operation":"Execute","query":"EVALUATE Sales","maxRows":100}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"dax_query_operations","arguments":{"request":{"operation":"Validate","query":"EVALUATE Sales"}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"dax_query_operations","arguments":{"request":{"operation":"Execute","query":"EVALUATE ROW(\"Total\", [Total Amount])","impersonation":{"roles":["East only"]}}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"dax_query_operations","arguments":{"request":{"operation":"Execute","query":"EVALUATE ROW(\"Total\", [Total Amount])","impersonation":{"userPrincipalName":"<user@domain>"}}}}
```

| `operation` | Required | Optional |
|---|---|---|
| `Execute` | `query` | `maxRows` (default 1000, 1–5000), `timeoutSeconds` (default 200), `impersonation` |
| `Validate` | `query` | `timeoutSeconds` (default 10) |
| `Help` | – | – |

- `operation` is case-insensitive; keys are camelCase as shown (a `"Operation"` key is refused by the gateway). `connectionName` is optional.
- One query per call; it may hold `DEFINE` and `EVALUATE`.
- `impersonation.roles`: run as these model roles (you need to be a member or workspace admin). `impersonation.userPrincipalName`: run as that user; with `roles` too, that user must be a member of one of them.
- Execution metrics options shown by `Help` (`GetExecutionMetrics`, `ExecutionMetricsOnly`) were ignored: rows came back, no metrics.

Errors (`isError: true`):
- `Missing required parameters for Execute operation: Query`
- `MaxRows must be between 1 and 5000.`
- `DAX query validation failed: Query (1, 10) Failed to resolve name 'Nope'. ...`
- `DAX query execution failed: You are not a member of any of the roles specified for the '<model id>' database, or one or more of those roles do not exist. ...`
