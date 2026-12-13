---
plane: Fabric
spotultra_id: "887"
operation_id: SectionRoleAssignments_UpdateSectionRoleAssignment
capability: playbooks/playbook/update-section-role-assignment
method: PATCH
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/roleAssignments/{sectionPath}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 887 — SectionRoleAssignments_UpdateSectionRoleAssignment

## Commonly confused with

### Fabric 900 — SectionRoleAssignments_AddSectionRoleAssignment

fabric/900 grants a role to a principal that has no direct assignment on the section; this operation changes an existing one.

Choose Fabric 900 when: the principal has no direct assignment yet.

### Fabric 854 — SectionRoleAssignments_DeleteSectionRoleAssignment

fabric/854 removes the direct assignment; this operation keeps it with another role.

Choose Fabric 854 when: the principal should lose its direct role.

### Fabric 579 — Workspaces_UpdateWorkspaceRoleAssignment

fabric/579 changes a workspace role, by its assignment ID; this operation changes a section role inside one Playbook, by principal ID.

Choose Fabric 579 when: the role to change is a workspace role.

### Fabric 927 — Sections_CreateOrUpdateSection

fabric/927 creates, updates or renames the section itself; this operation changes a principal's role on a section.

Choose Fabric 927 when: the section's name or description should change.
