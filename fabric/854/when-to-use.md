---
plane: Fabric
spotultra_id: "854"
operation_id: SectionRoleAssignments_DeleteSectionRoleAssignment
capability: playbooks/playbook/delete-section-role-assignment
method: DELETE
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/roleAssignments/{sectionPath}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 854 — SectionRoleAssignments_DeleteSectionRoleAssignment

## Use this when

- A person, group or service principal should no longer have a role on a Playbook section.
- I want to remove a Curator from a section.
- I granted a role on the wrong section and want to take it back.
- I am moving a principal's access from a child section to its parent and want to remove the child assignment.
