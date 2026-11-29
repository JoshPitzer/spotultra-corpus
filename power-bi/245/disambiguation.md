---
plane: PowerBI
spotultra_id: "245"
operation_id: Groups_AddGroupUser
capability: user-access/workspace-users/add
method: POST
path: /v1.0/myorg/groups/{groupId}/users
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 245 — Groups_AddGroupUser

## Commonly confused with

### PowerBI 244 — Groups_GetGroupUsers

This sibling lists existing users in the workspace rather than adding one.

Choose PowerBI 244 when: the goal is only to read who currently has access to the workspace.
Choose this operation when: the goal is to grant a new principal access to the workspace.

### PowerBI 246 — Groups_UpdateGroupUser

This sibling changes an existing user's access level rather than adding a new user.

Choose PowerBI 246 when: the principal already has access and only its access right needs to change.
Choose this operation when: the principal does not yet have access and needs to be added.

### PowerBI 247 — Groups_DeleteUserInGroup

This sibling removes a user from the workspace rather than adding one.

Choose PowerBI 247 when: the goal is to revoke a principal's access to the workspace.
Choose this operation when: the goal is to grant access, not remove it.

### PowerBI 39 — Groups_GetGroupUsersAsAdmin

This sibling lists users for any workspace tenant-wide as an admin action, rather than adding one.

Choose PowerBI 39 when: a Fabric administrator needs to inspect the user list of any workspace in the tenant.
Choose this operation when: the caller has write access to a specific workspace and wants to add a principal to it.

### PowerBI 40 — Groups_AddUserAsAdmin

This sibling adds a user to ANY workspace tenant-wide as an admin action, not scoped to a workspace the caller already belongs to.

Choose PowerBI 40 when: a Fabric administrator needs to grant access to a workspace it doesn't necessarily belong to, tenant-wide.
Choose this operation when: the caller already has write access to the specific workspace being granted.

### PowerBI 41 — Groups_DeleteUserAsAdmin

This sibling removes a user from any workspace tenant-wide as an admin action.

Choose PowerBI 41 when: a Fabric administrator needs to revoke access to a workspace tenant-wide.
Choose this operation when: the goal is to grant access to a workspace the caller already belongs to, not remove it.

### Fabric 576 — Workspaces_AddWorkspaceRoleAssignment

Grants a role on the same workspace through the Fabric plane, and takes only the principal's Microsoft Entra object ID where this operation also takes a user's sign-in name.

Choose Fabric 576 when: the principal's object ID is known and the grant goes through the Fabric plane, or the principal is the entire tenant.
Choose this operation when: the person names a user by email address or sign-in name. It does not take a group or a service principal by name: those need their object ID on both planes.
