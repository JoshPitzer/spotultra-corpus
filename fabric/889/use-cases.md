---
plane: Fabric
spotultra_id: "889"
operation_id: UserPreference_UpdateUserPreference
capability: playbooks/playbook/update-user-preference
method: PATCH
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/userPreference
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 889 — UserPreference_UpdateUserPreference

## 1. Excluding a Playbook

A user whose answers draw on an unrelated Playbook sets `active` to false with fabric/889.

## 2. Respecting policy

A script reads `lockState` with fabric/874 and calls fabric/889 only when it is `Unlocked`, avoiding `UserPreferenceNotChangeable`.

## 3. Configuring an agent identity

A service principal used by an agent includes the Playbooks it needs with fabric/889 and then queries with fabric/892.
