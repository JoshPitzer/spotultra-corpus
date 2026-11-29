---
plane: Fabric
spotultra_id: "575"
operation_id: Workspaces_ListWorkspaceRoleAssignments
capability: user-access/workspace-roles/list
method: GET
path: /v1/workspaces/{workspaceId}/roleAssignments
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 575 — Workspaces_ListWorkspaceRoleAssignments

## Commonly confused with

### Fabric 576 — Workspaces_AddWorkspaceRoleAssignment

Grants a new role assignment on this workspace, rather than listing the ones that already exist.

Choose Fabric 576 when: the need is to give a new principal a workspace role.
Choose this operation when: the need is only to see who already has a role assignment on the workspace.

### Fabric 578 — Workspaces_GetWorkspaceRoleAssignment

Retrieves one specific role assignment by its own id, rather than listing all assignments on the workspace.

Choose Fabric 578 when: the workspace role assignment id is already known and only that one assignment's details are needed.
Choose this operation when: the full list of assignments on the workspace needs to be seen.

### Fabric 579 — Workspaces_UpdateWorkspaceRoleAssignment

Changes an existing role assignment's role, rather than listing them.

Choose Fabric 579 when: the need is to change what role a principal already holds on the workspace.
Choose this operation when: the need is only to view the current assignments, not change any of them.

### Fabric 577 — Workspaces_DeleteWorkspaceRoleAssignment

Removes a role assignment from this workspace, rather than listing them.

Choose Fabric 577 when: the need is to revoke a principal's access to the workspace entirely.
Choose this operation when: the need is only to see who currently has access, not to remove anyone.
