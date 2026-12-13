---
plane: Fabric
spotultra_id: "922"
operation_id: Groups_ListGroups
capability: playbooks/playbook/list-groups
method: GET
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/{path}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 922 — Groups_ListGroups

## Commonly confused with

### Fabric 924 — Sections_GetSection

Same GET route: `resource=section` selects fabric/924, which returns a section's description and its immediate children (child sections and the context root); this operation, selected by `resource=contextRoot`, lists the groups.

Choose Fabric 924 when: you need the section's description or its child sections.

### Fabric 923 — Groups_GetGroup

Same GET route: `resource=group` selects fabric/923, which returns one group's description and contexts; this operation lists all the groups of a section.

Choose Fabric 923 when: you already know the group's path.

### Fabric 868 — SectionRoleAssignments_ListSectionRoleAssignments

fabric/868 lists the principals with a direct role on a section; this operation lists the section's groups of contexts.

Choose Fabric 868 when: you need to know who has access.
