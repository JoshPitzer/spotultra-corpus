---
plane: Fabric
spotultra_id: "868"
operation_id: SectionRoleAssignments_ListSectionRoleAssignments
capability: playbooks/playbook/list-section-role-assignments
method: GET
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/roleAssignments/{sectionPath}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 868 — SectionRoleAssignments_ListSectionRoleAssignments

## Use this when

- I want to know who has a role directly on a Playbook section.
- I need a principal's ID before changing or removing its section role.
- I want to audit which Curators a section has.
- I want to check that a role I just added is in place.
