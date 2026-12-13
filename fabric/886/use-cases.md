---
plane: Fabric
spotultra_id: "886"
operation_id: Items_UpdatePlaybook
capability: playbooks/playbook/update-playbook
method: PATCH
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 886 — Items_UpdatePlaybook

## 1. Renaming

An admin renames a Playbook with fabric/886 and reads it back with fabric/867. Scripts that call fabric/868 or fabric/900 now start `sectionPath` with the new name, and those that call the section, group and context operations such as fabric/924 or fabric/925 start `path` with it.

## 2. Describing a Playbook

An owner adds a description saying which team curates the Playbook with fabric/886.

## 3. Rename versus content

A team needs a new name and a new section layout; they rename with fabric/886 and replace the hierarchy with fabric/901.
