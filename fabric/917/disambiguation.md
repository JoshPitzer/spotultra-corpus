---
plane: Fabric
spotultra_id: "917"
operation_id: Contexts_DeleteContext
capability: playbooks/playbook/delete-context
method: DELETE
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/{path}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 917 — Contexts_DeleteContext

## Commonly confused with

### Fabric 918 — Groups_DeleteGroup

Same DELETE route: `resource=group` selects fabric/918, which deletes a whole group (with `recursive`, together with its contexts); this operation, selected by `resource=context`, deletes one context and keeps its group.

Choose Fabric 918 when: the group itself should go.

### Fabric 919 — Sections_DeleteSection

Same DELETE route: `resource=section` selects fabric/919, which deletes a section (with `recursive`, together with everything beneath it); this operation deletes one context.

Choose Fabric 919 when: a whole section should go.

### Fabric 888 — Contexts_UpdateContext

fabric/888 keeps the context and replaces only its summary; this operation removes it.

Choose Fabric 888 when: the context should stay with a new summary.

### Fabric 925 — Contexts_CreateOrUpdateContext

fabric/925 replaces a context entirely, with new content or a new reference; this operation removes it.

Choose Fabric 925 when: the context should stay with new content.
