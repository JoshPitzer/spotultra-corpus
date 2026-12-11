Keeps operations with a step of this type: `RuleTriggered`, `AlertSent`, `RootCauseAnalysis`, `UserActionSelection`, `ActionExecuted`, `ParametersConfirmation` or `VisualizationCreated`.

```json
{"mode":"call","server_id":"microsoft/operations-agent-query","tool":"query_operations","arguments":{"stepType":"AlertSent"},"context":{"workspaceId":"<workspace id>","itemId":"<operations agent id>"}}
{"mode":"call","server_id":"microsoft/operations-agent-query","tool":"query_operations","arguments":{"stepType":"ActionExecuted","actionName":"restart"},"context":{"workspaceId":"<workspace id>","itemId":"<operations agent id>"}}
```
