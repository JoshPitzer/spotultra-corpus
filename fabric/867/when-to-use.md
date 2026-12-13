---
plane: Fabric
spotultra_id: "867"
operation_id: Items_GetPlaybook
capability: playbooks/playbook/get-playbook
method: GET
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 867 — Items_GetPlaybook

## Use this when

- I have a Playbook's ID and need its name, description, folder or sensitivity label.
- I want to confirm a Playbook exists after creating or renaming it.
- I need a Playbook's `logicalId` or `folderId`.
- I want item properties only, not the section hierarchy.
