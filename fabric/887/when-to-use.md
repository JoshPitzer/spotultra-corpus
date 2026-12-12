---
plane: Fabric
spotultra_id: "887"
operation_id: SectionRoleAssignments_UpdateSectionRoleAssignment
capability: playbooks/playbook/update-section-role-assignment
method: PATCH
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/roleAssignments/{sectionPath}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 887 — SectionRoleAssignments_UpdateSectionRoleAssignment

## Use this when

- A section User should become a Curator.
- A Curator should keep access to a section but no longer curate it.
- I want to change a principal's section role without removing and re-adding it.
- A group's responsibilities for a section have changed.
