A playbook ID from `generate_playbook`. Omit it to read the committed playbook.

```json
{"mode":"call","server_id":"microsoft/operations-agent-configure","tool":"get_playbook_summary","arguments":{},"context":{"workspaceId":"<workspace id>","itemId":"<operations agent id>"}}
{"mode":"call","server_id":"microsoft/operations-agent-configure","tool":"get_playbook_summary","arguments":{"playbookId":"<playbook id>"},"context":{"workspaceId":"<workspace id>","itemId":"<operations agent id>"}}
```

- The ID of a failed generation returns `No playbook has been generated for this agent.`
