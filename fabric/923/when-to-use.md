---
plane: Fabric
spotultra_id: "923"
operation_id: Groups_GetGroup
capability: playbooks/playbook/get-group
method: GET
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/{path}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 923 — Groups_GetGroup

## Use this when

- I want to see which contexts a group holds.
- I need a context's path before reading, changing or deleting it.
- I want a group's description.
- I want to check whether a group is empty before deleting it.
