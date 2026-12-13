---
plane: Fabric
spotultra_id: "889"
operation_id: UserPreference_UpdateUserPreference
capability: playbooks/playbook/update-user-preference
method: PATCH
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/userPreference
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 889 — UserPreference_UpdateUserPreference

## Use this when

- I want a Playbook left out of my Microsoft IQ agent-query context.
- I want a Playbook included in my agent-query context again.
- An agent running as a service principal should use only some Playbooks.
- I want to set the preference and get the resolved state back in one call.
