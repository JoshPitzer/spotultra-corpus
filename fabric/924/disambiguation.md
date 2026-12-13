---
plane: Fabric
spotultra_id: "924"
operation_id: Sections_GetSection
capability: playbooks/playbook/get-section
method: GET
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/{path}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 924 — Sections_GetSection

## Commonly confused with

### Fabric 922 — Groups_ListGroups

Same GET route: `resource=contextRoot` selects fabric/922, which lists the section's groups; this operation, selected by `resource=section`, returns the section's description and its child sections and context root.

Choose Fabric 922 when: you want the section's groups.

### Fabric 899 — Items_GetPlaybookDefinition

fabric/899 returns the whole section hierarchy as a definition and needs read and write permissions on the Playbook item; this operation returns one section and needs only a section role.

Choose Fabric 899 when: you want the complete hierarchy, for example to export it.

### Fabric 868 — SectionRoleAssignments_ListSectionRoleAssignments

fabric/868 lists the role assignments on a section, on the `sections/roleAssignments/{sectionPath}` route; this operation returns the section's description and children.

Choose Fabric 868 when: you need to know who has a role on the section.

### Fabric 867 — Items_GetPlaybook

fabric/867 returns the Playbook item's properties; this operation returns one section inside it.

Choose Fabric 867 when: you need the item's name, folder or label.
