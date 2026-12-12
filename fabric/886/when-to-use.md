---
plane: Fabric
spotultra_id: "886"
operation_id: Items_UpdatePlaybook
capability: playbooks/playbook/update-playbook
method: PATCH
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 886 — Items_UpdatePlaybook

## Use this when

- I want to rename a Playbook.
- I want to add or change a Playbook's description.
- I want to change item properties without touching the sections.
- I need to know that a rename changes the section paths other calls use.
