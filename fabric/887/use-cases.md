---
plane: Fabric
spotultra_id: "887"
operation_id: SectionRoleAssignments_UpdateSectionRoleAssignment
capability: playbooks/playbook/update-section-role-assignment
method: PATCH
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/roleAssignments/{sectionPath}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 887 — SectionRoleAssignments_UpdateSectionRoleAssignment

## 1. Promoting a user

A Curator finds the user's `id` with fabric/868 and changes the role to `Curator` with fabric/887.

## 2. Downgrading a Curator

A principal should only read the section; the Curator sets its role to `User` with fabric/887 instead of removing it with fabric/854.

## 3. Handling a missing assignment

fabric/887 returns `SectionRoleAssignmentNotFound` because the principal's access came from a parent section; the Curator adds a direct assignment with fabric/900 instead.
