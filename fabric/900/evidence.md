---
plane: Fabric
spotultra_id: "900"
operation_id: SectionRoleAssignments_AddSectionRoleAssignment
capability: playbooks/playbook/add-section-role-assignment
method: POST
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/roleAssignments/{sectionPath}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 900 — SectionRoleAssignments_AddSectionRoleAssignment

## Spec source

`tools/sources/authoring/playbooks/actions/playbook.json` — the operation located by `"x-spotultra-spotultra-id": "900"` on the Fabric plane.

## Upstream source

- Repository: https://github.com/microsoft/fabric-rest-api-specs.git
- Commit: `f9be01fed991e2cb7d96f003dbd0ca09efaf870a`, committed 2026-12-08
- Location: `playbook/swagger.json` paths["/workspaces/{workspaceId}/playbooks/{playbookId}/sections/roleAssignments/{sectionPath}"].post
- https://github.com/microsoft/fabric-rest-api-specs/blob/f9be01fed991e2cb7d96f003dbd0ca09efaf870a/playbook/swagger.json
