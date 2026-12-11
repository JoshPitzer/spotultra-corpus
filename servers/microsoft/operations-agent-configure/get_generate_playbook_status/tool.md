Returns the state of a playbook generation as JSON. Read-only.

```json
{"mode":"call","server_id":"microsoft/operations-agent-configure","tool":"get_generate_playbook_status","arguments":{"playbookId":"<playbook id>"},"context":{"workspaceId":"<workspace id>","itemId":"<operations agent id>"}}
```

Find the `context` IDs with `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'OperationsAgent'"}`: `itemId` is the Operations Agent `value[].id`, `workspaceId` its `value[].hierarchy.workspace.id`.

## Parameters

| Parameter | Use it when | Example |
|---|---|---|
| `playbookId` | Checking a given generation; omit for the latest. | `"<playbook id>"` |

## Reply → next call

| Reply shows | Do |
|---|---|
| `"state":"InProgress"` | Call again later. On an F2 capacity one generation was still `InProgress` after 30 minutes: tell the person rather than wait on. |
| `"state":"Failed"`, `"error":"Exception of type 'Microsoft.Fabric.OAgents.Inference.LlmClient.Exceptions.MlWorkloadClientException' was thrown."` | Generation failed. Seen for every generation on a trial capacity: do not retry there; tell the person. |
| `"state":"Initializing"`, `"startTime":null` | Seen before any generation was started: run `generate_playbook`. |
| `upstream_protocol_error` -32000 `Internal error invoking tool 'get_generate_playbook_status'.` | Unknown `playbookId`; also seen once right after `generate_playbook`, when a second call worked. |
| `context_required` | Nothing was sent: add `context` with `workspaceId` and the Operations Agent's `itemId`. |
| `upstream_protocol_error` -32601 `EntityNotFound` | No item with that `itemId` in that workspace, or no access. |

Not verified live: a `Completed` state.
