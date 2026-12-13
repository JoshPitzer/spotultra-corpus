---
plane: Fabric
spotultra_id: "900"
operation_id: SectionRoleAssignments_AddSectionRoleAssignment
capability: playbooks/playbook/add-section-role-assignment
method: POST
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/roleAssignments/{sectionPath}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 900 — SectionRoleAssignments_AddSectionRoleAssignment

## Use this when

- A person, group or service principal needs access to a Playbook section.
- I want to make someone a Curator of a section.
- A new Playbook needs its first section roles.
- An agent's service principal needs to see a section's context.
