---
plane: Fabric
spotultra_id: "576"
operation_id: Workspaces_AddWorkspaceRoleAssignment
capability: user-access/workspace-roles/add
method: POST
path: /v1/workspaces/{workspaceId}/roleAssignments
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 576 — Workspaces_AddWorkspaceRoleAssignment

## Commonly confused with

### Fabric 575 — Workspaces_ListWorkspaceRoleAssignments

Lists existing role assignments on this workspace, rather than adding a new one.

Choose Fabric 575 when: the need is only to see who already has a role on the workspace.
Choose this operation when: the need is to grant a new principal a role on the workspace.

### Fabric 578 — Workspaces_GetWorkspaceRoleAssignment

Retrieves an existing role assignment by its id, rather than creating a new one.

Choose Fabric 578 when: the need is to look up the details of an assignment that already exists.
Choose this operation when: the need is to grant a role to a principal that does not yet have one.

### Fabric 579 — Workspaces_UpdateWorkspaceRoleAssignment

Changes an existing role assignment's role, rather than creating a brand-new assignment.

Choose Fabric 579 when: the principal already has a role on the workspace and only the role itself needs to change.
Choose this operation when: the principal does not yet have any role assignment on the workspace.

### Fabric 577 — Workspaces_DeleteWorkspaceRoleAssignment

Removes an existing role assignment, rather than adding a new one.

Choose Fabric 577 when: the need is to revoke a principal's access to the workspace.
Choose this operation when: the need is to grant access, not remove it.

### PowerBI 245 — Groups_AddGroupUser

Grants a role on the same workspace through the Power BI plane, and takes a user's sign-in name (email address) where this operation takes only the principal's Microsoft Entra object ID.

Choose PowerBI 245 when: the person names a user by email address or sign-in name and the user's object ID is not known.
Choose this operation when: the principal's object ID is known, or the principal is the entire tenant. A group or service principal needs its object ID on both planes.
