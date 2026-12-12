---
plane: Fabric
spotultra_id: "918"
operation_id: Groups_DeleteGroup
capability: playbooks/playbook/delete-group
method: DELETE
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/{path}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 918 — Groups_DeleteGroup

## Use this when

- A group of contexts in a Playbook section is no longer needed.
- I have emptied a group and want to remove it.
- I want to remove a group together with every context in it, in one call.
- I am reorganizing a section's groups without touching the rest of the Playbook.
