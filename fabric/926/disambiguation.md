---
plane: Fabric
spotultra_id: "926"
operation_id: Groups_CreateOrUpdateGroup
capability: playbooks/playbook/create-or-update-group
method: PUT
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/{path}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 926 — Groups_CreateOrUpdateGroup

## Commonly confused with

### Fabric 927 — Sections_CreateOrUpdateSection

Same PUT route: `resource=section` selects fabric/927, which creates, updates or renames a section; this operation, selected by `resource=group`, does the same for a group of contexts inside a section.

Choose Fabric 927 when: the path names a section.

### Fabric 925 — Contexts_CreateOrUpdateContext

Same PUT route: `resource=context` selects fabric/925, which writes one context into an existing group; this operation creates or changes the group.

Choose Fabric 925 when: you are adding or replacing a context.

### Fabric 918 — Groups_DeleteGroup

fabric/918 deletes a group; this operation creates, updates or renames one.

Choose Fabric 918 when: the group should go.
