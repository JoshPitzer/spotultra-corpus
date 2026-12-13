---
plane: Fabric
spotultra_id: "900"
operation_id: SectionRoleAssignments_AddSectionRoleAssignment
capability: playbooks/playbook/add-section-role-assignment
method: POST
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/roleAssignments/{sectionPath}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 900 — SectionRoleAssignments_AddSectionRoleAssignment

## Commonly confused with

### Fabric 887 — SectionRoleAssignments_UpdateSectionRoleAssignment

fabric/887 changes the role of a principal that already has a direct assignment; this operation adds a new one.

Choose Fabric 887 when: the principal already has a direct assignment on the section.

### Fabric 576 — Workspaces_AddWorkspaceRoleAssignment

fabric/576 grants a workspace role (`Admin`, `Member`, `Contributor`, `Viewer`); this operation grants a section role inside one Playbook, by principal ID and type.

Choose Fabric 576 when: the principal needs a workspace role.

### Fabric 854 — SectionRoleAssignments_DeleteSectionRoleAssignment

fabric/854 removes a direct section role assignment; this operation adds one.

Choose Fabric 854 when: access should be taken away.

### Fabric 927 — Sections_CreateOrUpdateSection

fabric/927 creates or changes a section; this operation grants a principal a role on a section that exists.

Choose Fabric 927 when: the section itself has to be created.
