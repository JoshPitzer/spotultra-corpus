---
plane: Fabric
spotultra_id: "854"
operation_id: SectionRoleAssignments_DeleteSectionRoleAssignment
capability: playbooks/playbook/delete-section-role-assignment
method: DELETE
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/roleAssignments/{sectionPath}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 854 — SectionRoleAssignments_DeleteSectionRoleAssignment

## Commonly confused with

### Fabric 887 — SectionRoleAssignments_UpdateSectionRoleAssignment

fabric/887 keeps the principal's direct assignment and changes its role between `User` and `Curator`; this operation removes the assignment.

Choose Fabric 887 when: the principal should keep access with a different role.

### Fabric 868 — SectionRoleAssignments_ListSectionRoleAssignments

fabric/868 lists the direct assignments on a section and gives the principal IDs this operation needs; it changes nothing.

Choose Fabric 868 when: you need to find who is assigned before removing anyone.

### Fabric 577 — Workspaces_DeleteWorkspaceRoleAssignment

fabric/577 removes a workspace role assignment, by its assignment ID; this operation removes a section role inside one Playbook, by principal ID.

Choose Fabric 577 when: the access to remove is a workspace role.

### Fabric 919 — Sections_DeleteSection

fabric/919 deletes the section itself; this operation removes one principal's role on the section and keeps the section.

Choose Fabric 919 when: the section should go, not just someone's access to it.
