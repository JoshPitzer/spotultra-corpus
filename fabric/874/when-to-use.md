---
plane: Fabric
spotultra_id: "874"
operation_id: UserPreference_GetUserPreference
capability: playbooks/playbook/get-user-preference
method: GET
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/userPreference
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 874 — UserPreference_GetUserPreference

## Use this when

- I want to know whether a Playbook is part of my Microsoft IQ agent-query context.
- I want to know whether I can change that preference or whether policy locks it.
- I want to check the preference before changing it.
- An agent or service principal needs its own resolved preference for a Playbook.
