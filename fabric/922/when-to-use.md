---
plane: Fabric
spotultra_id: "922"
operation_id: Groups_ListGroups
capability: playbooks/playbook/list-groups
method: GET
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/{path}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 922 — Groups_ListGroups

## Use this when

- I want to see which groups a Playbook section has.
- I need a group's path before reading, renaming or deleting it.
- I want the groups in the order the section keeps them.
- I want to walk a section's contexts group by group.
