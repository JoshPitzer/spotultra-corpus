A playbook ID from `generate_playbook`. Omit it to read the committed playbook.

```json
{"mode":"call","server_id":"microsoft/operations-agent-configure","tool":"get_playbook_rules","arguments":{},"context":{"workspaceId":"<workspace id>","itemId":"<operations agent id>"}}
{"mode":"call","server_id":"microsoft/operations-agent-configure","tool":"get_playbook_rules","arguments":{"playbookId":"<playbook id>"},"context":{"workspaceId":"<workspace id>","itemId":"<operations agent id>"}}
```

- An unknown ID is not an error: the reply is `[]`.
