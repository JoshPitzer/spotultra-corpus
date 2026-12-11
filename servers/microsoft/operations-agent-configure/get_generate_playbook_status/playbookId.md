The `playbookId` from `generate_playbook`. Omit it for the latest generation.

```json
{"mode":"call","server_id":"microsoft/operations-agent-configure","tool":"get_generate_playbook_status","arguments":{"playbookId":"<playbook id>"},"context":{"workspaceId":"<workspace id>","itemId":"<operations agent id>"}}
{"mode":"call","server_id":"microsoft/operations-agent-configure","tool":"get_generate_playbook_status","arguments":{},"context":{"workspaceId":"<workspace id>","itemId":"<operations agent id>"}}
```

Error: unknown ID: `upstream_protocol_error` -32000 `Internal error invoking tool 'get_generate_playbook_status'.`
