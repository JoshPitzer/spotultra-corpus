---
plane: Fabric
spotultra_id: "926"
operation_id: Groups_CreateOrUpdateGroup
capability: playbooks/playbook/create-or-update-group
method: PUT
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/{path}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 926 — Groups_CreateOrUpdateGroup

## Use this when

- I need a new group in a Playbook section to hold contexts.
- I want to change a group's description.
- I want to rename a group without recreating it and its contexts.
- A context cannot be created because its group does not exist yet.
