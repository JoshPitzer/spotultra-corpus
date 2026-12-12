---
plane: Fabric
spotultra_id: "918"
operation_id: Groups_DeleteGroup
capability: playbooks/playbook/delete-group
method: DELETE
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/{path}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 918 — Groups_DeleteGroup

## Commonly confused with

### Fabric 917 — Contexts_DeleteContext

Same DELETE route: `resource=context` selects fabric/917, which deletes one context and keeps its group; this operation, selected by `resource=group`, deletes the group.

Choose Fabric 917 when: only one context should go.

### Fabric 919 — Sections_DeleteSection

Same DELETE route: `resource=section` selects fabric/919, which deletes a section and, with `recursive`, everything beneath it; this operation deletes one group in a section.

Choose Fabric 919 when: the whole section should go.

### Fabric 926 — Groups_CreateOrUpdateGroup

fabric/926 creates, updates or renames a group and keeps its place in the section; this operation removes it.

Choose Fabric 926 when: the group should stay with a new name or description.
