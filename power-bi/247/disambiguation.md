---
plane: PowerBI
spotultra_id: "247"
operation_id: Groups_DeleteUserInGroup
capability: user-access/workspace-users/remove
method: DELETE
path: /v1.0/myorg/groups/{groupId}/users/{user}
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 247 — Groups_DeleteUserInGroup

## Commonly confused with

### PowerBI 244 — Groups_GetGroupUsers

This sibling lists existing users in the workspace rather than removing one.

Choose PowerBI 244 when: the goal is only to see who currently has access.
Choose this operation when: the goal is to revoke a specific principal's access.

### PowerBI 245 — Groups_AddGroupUser

This sibling adds a user rather than removing one.

Choose PowerBI 245 when: a principal needs to be granted access to the workspace.
Choose this operation when: a principal's access needs to be revoked.

### PowerBI 246 — Groups_UpdateGroupUser

This sibling changes a user's access level rather than removing them entirely.

Choose PowerBI 246 when: the principal should keep some access but at a different level.
Choose this operation when: the principal should have no access to the workspace at all.

### PowerBI 39 — Groups_GetGroupUsersAsAdmin

This sibling lists users for any workspace tenant-wide as an admin action.

Choose PowerBI 39 when: a Fabric administrator needs to inspect the user list of any workspace in the tenant.
Choose this operation when: the caller has write access to a specific workspace and wants to remove a principal from it.

### PowerBI 40 — Groups_AddUserAsAdmin

This sibling adds a user to any workspace tenant-wide as an admin action.

Choose PowerBI 40 when: a Fabric administrator needs to grant access to any workspace tenant-wide.
Choose this operation when: the goal is to remove a principal from a workspace the caller already belongs to.

### PowerBI 41 — Groups_DeleteUserAsAdmin

This sibling removes a user from ANY workspace tenant-wide as an admin action, not scoped to a workspace the caller already belongs to.

Choose PowerBI 41 when: a Fabric administrator needs to revoke a principal's access to any workspace in the tenant, regardless of the admin's own membership in it.
Choose this operation when: the caller already has write access to the specific workspace the principal is being removed from.
