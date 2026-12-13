---
plane: Fabric
spotultra_id: "867"
operation_id: Items_GetPlaybook
capability: playbooks/playbook/get-playbook
method: GET
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 867 — Items_GetPlaybook

## 1. Checking a new Playbook

After fabric/898 completes, a script reads the new Playbook with fabric/867 to confirm its name and folder.

## 2. Confirming a rename

An admin renames a Playbook with fabric/886 and reads it back with fabric/867.

## 3. Properties before content

A reviewer reads the Playbook's properties with fabric/867 and then its sections with fabric/899.
