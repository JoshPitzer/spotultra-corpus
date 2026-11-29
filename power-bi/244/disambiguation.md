---
plane: PowerBI
spotultra_id: "244"
operation_id: Groups_GetGroupUsers
capability: user-access/workspace-users/list
method: GET
path: /v1.0/myorg/groups/{groupId}/users
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 244 — Groups_GetGroupUsers

## Commonly confused with

### PowerBI 245 — Groups_AddGroupUser

This sibling adds a user to the workspace rather than listing existing ones.

Choose PowerBI 245 when: the goal is to grant a new user, group, or service principal access to the workspace.
Choose this operation when: the goal is simply to see who already has access to the workspace.

### PowerBI 246 — Groups_UpdateGroupUser

This sibling changes an existing user's access level in the workspace rather than listing them.

Choose PowerBI 246 when: a user already has access and their permission level needs to change.
Choose this operation when: the goal is to read the current membership and access levels, not change them.

### PowerBI 247 — Groups_DeleteUserInGroup

This sibling removes a user from the workspace rather than listing them.

Choose PowerBI 247 when: the goal is to revoke a user's access to the workspace entirely.
Choose this operation when: the goal is to see who has access, not to remove anyone.

### PowerBI 39 — Groups_GetGroupUsersAsAdmin

This sibling lists users for any workspace in the tenant as a Fabric/Power BI admin action, not scoped to workspaces the caller already belongs to.

Choose PowerBI 39 when: the caller is a Fabric administrator who needs to inspect the user list of a workspace it does not necessarily belong to, tenant-wide.
Choose this operation when: the caller only needs the user list of a workspace it already has access to, with no administrator role required.

### PowerBI 40 — Groups_AddUserAsAdmin

This sibling adds a user to any workspace tenant-wide as an admin action.

Choose PowerBI 40 when: a Fabric administrator needs to grant access to a workspace the admin doesn't necessarily belong to.
Choose this operation when: the goal is only to read the current membership of a workspace the caller already belongs to.

### PowerBI 41 — Groups_DeleteUserAsAdmin

This sibling removes a user from any workspace tenant-wide as an admin action.

Choose PowerBI 41 when: a Fabric administrator needs to revoke access to a workspace tenant-wide, regardless of the admin's own membership in it.
Choose this operation when: the goal is only to read the current membership of a workspace the caller already belongs to.
