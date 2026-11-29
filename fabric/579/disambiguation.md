---
plane: Fabric
spotultra_id: "579"
operation_id: Workspaces_UpdateWorkspaceRoleAssignment
capability: user-access/workspace-roles/update
method: PATCH
path: /v1/workspaces/{workspaceId}/roleAssignments/{workspaceRoleAssignmentId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 579 — Workspaces_UpdateWorkspaceRoleAssignment

## Commonly confused with

### Fabric 575 — Workspaces_ListWorkspaceRoleAssignments

Lists all role assignments on this workspace, rather than modifying one.

Choose Fabric 575 when: the need is only to see the current assignments, for example to find the one to change.
Choose this operation when: an existing assignment's role already needs to change.

### Fabric 576 — Workspaces_AddWorkspaceRoleAssignment

Creates a brand-new role assignment for a principal that does not yet have one, rather than modifying an existing assignment.

Choose Fabric 576 when: the principal does not yet hold any role on the workspace.
Choose this operation when: the principal already has a role assignment and only the role itself needs to change.

### Fabric 578 — Workspaces_GetWorkspaceRoleAssignment

Reads the role assignment's current properties, rather than changing them.

Choose Fabric 578 when: the need is only to view the assignment's current role.
Choose this operation when: the assignment's role needs to actually change.

### Fabric 577 — Workspaces_DeleteWorkspaceRoleAssignment

Removes the role assignment entirely, rather than modifying its role.

Choose Fabric 577 when: the need is to revoke the principal's access to the workspace completely.
Choose this operation when: the principal should keep access to the workspace, just at a different role.
