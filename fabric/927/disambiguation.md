---
plane: Fabric
spotultra_id: "927"
operation_id: Sections_CreateOrUpdateSection
capability: playbooks/playbook/create-or-update-section
method: PUT
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/{path}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 927 — Sections_CreateOrUpdateSection

## Commonly confused with

### Fabric 926 — Groups_CreateOrUpdateGroup

Same PUT route: `resource=group` selects fabric/926, which creates, updates or renames a group of contexts inside a section; this operation, selected by `resource=section`, does the same for a section.

Choose Fabric 926 when: the path names a group.

### Fabric 925 — Contexts_CreateOrUpdateContext

Same PUT route: `resource=context` selects fabric/925, which writes one context into a group; this operation creates or changes a section.

Choose Fabric 925 when: you are adding or replacing a context.

### Fabric 901 — Items_UpdatePlaybookDefinition

fabric/901 replaces the whole hierarchy from a definition and removes what it leaves out; this operation creates or changes one section.

Choose Fabric 901 when: you are deploying a complete definition.

### Fabric 900 — SectionRoleAssignments_AddSectionRoleAssignment

fabric/900 grants a principal a role on an existing section; this operation creates or changes the section itself.

Choose Fabric 900 when: you are giving someone access to a section.

### Fabric 886 — Items_UpdatePlaybook

fabric/886 renames the Playbook item, which changes the first segment of every section path; this operation renames one section.

Choose Fabric 886 when: the Playbook itself should get a new name.
