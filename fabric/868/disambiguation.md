---
plane: Fabric
spotultra_id: "868"
operation_id: SectionRoleAssignments_ListSectionRoleAssignments
capability: playbooks/playbook/list-section-role-assignments
method: GET
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/roleAssignments/{sectionPath}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 868 — SectionRoleAssignments_ListSectionRoleAssignments

## Commonly confused with

### Fabric 575 — Workspaces_ListWorkspaceRoleAssignments

fabric/575 lists workspace roles (`Admin`, `Member`, `Contributor`, `Viewer`); this operation lists the `User` and `Curator` roles on one Playbook section.

Choose Fabric 575 when: you need workspace-level access.

### Fabric 384 — Items_ListItemAccessDetails

fabric/384 is an admin operation listing the principals with item permissions on an item; this operation lists section roles inside a Playbook.

Choose Fabric 384 when: you need item permissions, as an admin.

### Fabric 891 — MicrosoftIQ_AmIInScope

fabric/891 tells the caller whether any Microsoft IQ context they can see exists, across all Playbooks; this operation lists who holds a role on one section.

Choose Fabric 891 when: you only need to know whether the caller can see any context.

### Fabric 924 — Sections_GetSection

fabric/924 returns a section's description and immediate children, on the `sections/{path}` route with `resource=section`; this operation lists the role assignments on a section.

Choose Fabric 924 when: you need the section's content structure, not its access.
