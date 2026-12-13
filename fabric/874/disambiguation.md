---
plane: Fabric
spotultra_id: "874"
operation_id: UserPreference_GetUserPreference
capability: playbooks/playbook/get-user-preference
method: GET
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/userPreference
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 874 — UserPreference_GetUserPreference

## Commonly confused with

### Fabric 889 — UserPreference_UpdateUserPreference

fabric/889 sets the caller's preference and returns the resolved state; this operation only reads it.

Choose Fabric 889 when: you want to change the preference.

### Fabric 867 — Items_GetPlaybook

fabric/867 returns the Playbook's item properties, the same for every caller; this operation returns the caller's own preference.

Choose Fabric 867 when: you need the Playbook's name, folder or label.

### Fabric 891 — MicrosoftIQ_AmIInScope

fabric/891 answers whether any Microsoft IQ context the caller can see exists, across all Playbooks; this operation is about one Playbook's preference.

Choose Fabric 891 when: you want a tenant-wide yes or no.
