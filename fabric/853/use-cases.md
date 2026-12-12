---
plane: Fabric
spotultra_id: "853"
operation_id: Items_DeletePlaybook
capability: playbooks/playbook/delete-playbook
method: DELETE
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 853 — Items_DeletePlaybook

## 1. Cleaning up a test Playbook

An engineer lists Playbooks with fabric/866, finds the test Playbook by its display name, and deletes it with fabric/853.

## 2. Keeping a copy before deleting

Before removing a Playbook, a team saves its section hierarchy with fabric/899 to source control and then deletes the item with fabric/853. If it is needed again, fabric/898 recreates it from the saved definition.

## 3. Replacing a Playbook

A team creates the new Playbook with fabric/898, checks it with fabric/867, grants section roles with fabric/900, and deletes the old Playbook with fabric/853.
