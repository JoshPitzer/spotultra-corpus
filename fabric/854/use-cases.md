---
plane: Fabric
spotultra_id: "854"
operation_id: SectionRoleAssignments_DeleteSectionRoleAssignment
capability: playbooks/playbook/delete-section-role-assignment
method: DELETE
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/roleAssignments/{sectionPath}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 854 — SectionRoleAssignments_DeleteSectionRoleAssignment

## 1. Removing someone from a section

A Curator lists the section's direct assignments with fabric/868, takes the principal's `id`, removes the assignment with fabric/854, and lists again to confirm.

## 2. Moving a Curator grant up the hierarchy

A Curator role should cover a whole branch, so the Curator adds it on the parent section with fabric/900 and removes the direct assignment on the child section with fabric/854.

## 3. Removing versus downgrading

A principal should still see a section but no longer curate it. Instead of removing the assignment with fabric/854, the Curator changes its role to `User` with fabric/887.
