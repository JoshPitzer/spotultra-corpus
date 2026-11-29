---
plane: PowerBI
spotultra_id: "246"
operation_id: Groups_UpdateGroupUser
capability: user-access/workspace-users/update
method: PUT
path: /v1.0/myorg/groups/{groupId}/users
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 246 — Groups_UpdateGroupUser

## Commonly confused with

### PowerBI 244 — Groups_GetGroupUsers

This sibling lists existing users in the workspace rather than changing one's access.

Choose PowerBI 244 when: the goal is only to read who currently has access to the workspace and at what level.
Choose this operation when: an existing user's access level needs to change.

### PowerBI 245 — Groups_AddGroupUser

This sibling adds a brand-new user rather than changing an existing user's access level.

Choose PowerBI 245 when: the principal does not yet have any access to the workspace.
Choose this operation when: the principal already has access and only the level needs to change.

### PowerBI 247 — Groups_DeleteUserInGroup

This sibling removes a user entirely rather than changing their access level.

Choose PowerBI 247 when: the goal is to revoke all access for a principal.
Choose this operation when: the goal is to change the access level, keeping the principal on the workspace.

### PowerBI 39 — Groups_GetGroupUsersAsAdmin

This sibling lists users for any workspace tenant-wide as an admin action.

Choose PowerBI 39 when: a Fabric administrator needs to inspect the user list of any workspace in the tenant.
Choose this operation when: the caller has write access to the specific workspace and needs to change an existing user's access level there.

### PowerBI 40 — Groups_AddUserAsAdmin

This sibling adds a new user to any workspace tenant-wide as an admin action.

Choose PowerBI 40 when: a Fabric administrator needs to grant brand-new access to any workspace tenant-wide.
Choose this operation when: the principal already has access to a workspace the caller belongs to, and only the level needs to change.

### PowerBI 41 — Groups_DeleteUserAsAdmin

This sibling removes a user from ANY workspace tenant-wide as an admin action, not scoped to a workspace the caller already belongs to.

Choose PowerBI 41 when: a Fabric administrator needs to revoke a principal's access to any workspace tenant-wide.
Choose this operation when: the goal is to change an existing user's access level on a workspace the caller already belongs to, not remove them.
