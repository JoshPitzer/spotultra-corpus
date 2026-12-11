Starts generating the agent's playbook (its rules) from its instructions and data source, and saves the result. Returns at once.

Per Microsoft, a success is saved as the agent's playbook: get the person's agreement first. Set instructions and a data source first: it works from them.

```json
{"mode":"call","server_id":"microsoft/operations-agent-configure","tool":"generate_playbook","arguments":{},"context":{"workspaceId":"<workspace id>","itemId":"<operations agent id>"}}
```

Find the `context` IDs with `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'OperationsAgent'"}`: `itemId` is the Operations Agent `value[].id`, `workspaceId` its `value[].hierarchy.workspace.id`.

Parameters: none.

## Reply → next call

| Reply shows | Do |
|---|---|
| `{"playbookId":"<playbook id>","status":"InProgress","preview":false}` | Follow with `get_generate_playbook_status` and that `playbookId`. |
| `context_required` | Nothing was sent: add `context` with `workspaceId` and the Operations Agent's `itemId`. |
| `upstream_protocol_error` -32601 `EntityNotFound` | No item with that `itemId` in that workspace, or no access. |

On a trial capacity every generation ended `Failed` within seconds with `MlWorkloadClientException` (KQL database with and without data, and ontology sources). On an F2 capacity a generation stayed `InProgress` for over 30 minutes without completing (KQL source in another workspace). Not verified live: a successful generation.
