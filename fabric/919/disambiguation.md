---
plane: Fabric
spotultra_id: "919"
operation_id: Sections_DeleteSection
capability: playbooks/playbook/delete-section
method: DELETE
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/{path}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 919 — Sections_DeleteSection

## Commonly confused with

### Fabric 918 — Groups_DeleteGroup

Same DELETE route: `resource=group` selects fabric/918, which deletes one group of contexts and keeps the section; this operation, selected by `resource=section`, deletes the section.

Choose Fabric 918 when: only a group inside the section should go.

### Fabric 917 — Contexts_DeleteContext

Same DELETE route: `resource=context` selects fabric/917, which deletes one context; this operation deletes a section.

Choose Fabric 917 when: only one context should go.

### Fabric 854 — SectionRoleAssignments_DeleteSectionRoleAssignment

fabric/854 removes one principal's role on a section and keeps the section; this operation removes the section.

Choose Fabric 854 when: only someone's access to the section should go.

### Fabric 853 — Items_DeletePlaybook

fabric/853 deletes the whole Playbook item; this operation deletes one section inside it.

Choose Fabric 853 when: the Playbook itself should go.

### Fabric 901 — Items_UpdatePlaybookDefinition

fabric/901 replaces the whole hierarchy and removes every section the definition leaves out; this operation removes one named section.

Choose Fabric 901 when: you are deploying a complete definition.
