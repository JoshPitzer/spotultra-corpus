---
plane: Fabric
spotultra_id: "900"
operation_id: SectionRoleAssignments_AddSectionRoleAssignment
capability: playbooks/playbook/add-section-role-assignment
method: POST
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/roleAssignments/{sectionPath}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 900 — SectionRoleAssignments_AddSectionRoleAssignment

## 1. Setting up a new Playbook

After creating a Playbook with fabric/898, the owner grants a team's security group the `Curator` role on the top section with fabric/900.

## 2. Giving an agent access

A Curator adds the agent's service principal as `User` on a section with fabric/900; the agent can then receive context from that section through fabric/892.

## 3. Handling a duplicate

fabric/900 returns `SectionRoleAssignmentAlreadyExists`; the Curator changes the existing role with fabric/887 instead.
