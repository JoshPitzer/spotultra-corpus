---
plane: Fabric
spotultra_id: "874"
operation_id: UserPreference_GetUserPreference
capability: playbooks/playbook/get-user-preference
method: GET
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/userPreference
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 874 — UserPreference_GetUserPreference

## 1. Checking before changing

A user reads the preference with fabric/874; `lockState` is `Unlocked`, so they set `active` to false with fabric/889.

## 2. Explaining a locked preference

A user cannot change a Playbook's preference; fabric/874 returns `LockedByPolicy`, showing that certification policy decides it.

## 3. Agent start-up

An agent running as a service principal reads its preference for each Playbook it uses with fabric/874 before querying with fabric/892.
