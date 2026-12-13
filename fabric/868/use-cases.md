---
plane: Fabric
spotultra_id: "868"
operation_id: SectionRoleAssignments_ListSectionRoleAssignments
capability: playbooks/playbook/list-section-role-assignments
method: GET
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/roleAssignments/{sectionPath}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 868 — SectionRoleAssignments_ListSectionRoleAssignments

## 1. Auditing a section

A Curator lists the section's direct assignments with fabric/868 and reviews which principals are Curators.

## 2. Before a change

To downgrade a Curator, an engineer finds the principal's `id` with fabric/868 and changes its role with fabric/887.

## 3. Verifying a grant

After adding a group with fabric/900, a script lists the section with fabric/868 to confirm the assignment.
