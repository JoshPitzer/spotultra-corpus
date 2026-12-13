---
plane: Fabric
spotultra_id: "925"
operation_id: Contexts_CreateOrUpdateContext
capability: playbooks/playbook/create-or-update-context
method: PUT
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/{path}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 925 — Contexts_CreateOrUpdateContext

## Commonly confused with

### Fabric 888 — Contexts_UpdateContext

fabric/888 replaces only the summary and keeps the content or reference; this operation creates a context or replaces all of it.

Choose Fabric 888 when: only the summary changes.

### Fabric 926 — Groups_CreateOrUpdateGroup

Same PUT route: `resource=group` selects fabric/926, which creates, updates or renames the group that holds contexts; this operation, selected by `resource=context`, writes one context into an existing group.

Choose Fabric 926 when: the group does not exist yet, or the group itself should change.

### Fabric 927 — Sections_CreateOrUpdateSection

Same PUT route: `resource=section` selects fabric/927, which creates, updates or renames a section; this operation writes a context.

Choose Fabric 927 when: you are creating or changing a section.

### Fabric 917 — Contexts_DeleteContext

fabric/917 removes a context; this operation creates or replaces one.

Choose Fabric 917 when: the context should go.
