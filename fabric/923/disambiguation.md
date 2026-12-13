---
plane: Fabric
spotultra_id: "923"
operation_id: Groups_GetGroup
capability: playbooks/playbook/get-group
method: GET
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/{path}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 923 — Groups_GetGroup

## Commonly confused with

### Fabric 922 — Groups_ListGroups

Same GET route: `resource=contextRoot` selects fabric/922, which lists all groups of a section; this operation, selected by `resource=group`, returns one group with its contexts.

Choose Fabric 922 when: you do not know the group's path yet.

### Fabric 921 — Contexts_GetContext

Same GET route: `resource=context` selects fabric/921, which returns one context's summary and reference; this operation lists the contexts of a group by path.

Choose Fabric 921 when: you need a context's summary or reference.

### Fabric 924 — Sections_GetSection

Same GET route: `resource=section` selects fabric/924, which returns a section's description and immediate children; this operation returns a group's.

Choose Fabric 924 when: the path names a section.
