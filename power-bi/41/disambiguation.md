---
plane: PowerBI
spotultra_id: "41"
operation_id: Groups_DeleteUserAsAdmin
capability: user-access/workspace-users/admin-remove
method: DELETE
path: /v1.0/myorg/admin/groups/{groupId}/users/{user}
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 41 — Groups_DeleteUserAsAdmin

## Commonly confused with

### PowerBI 247 — Groups_DeleteUserInGroup

This sibling removes a user only from a workspace the caller already belongs to, not tenant-wide as an admin.

Choose PowerBI 247 when: the caller already has write access to the specific workspace the principal is being removed from, with no administrator role required.
Choose this operation when: the caller is a Fabric administrator revoking access to any workspace in the tenant, regardless of their own membership in it.

### PowerBI 39 — Groups_GetGroupUsersAsAdmin

This sibling lists users as an admin action rather than removing one.

Choose PowerBI 39 when: the goal is only to read the current membership of any workspace tenant-wide.
Choose this operation when: the goal is to revoke a principal's access to any workspace tenant-wide.

### PowerBI 40 — Groups_AddUserAsAdmin

This sibling adds a user as an admin action rather than removing one.

Choose PowerBI 40 when: the goal is to grant new access to any workspace tenant-wide.
Choose this operation when: the goal is to revoke existing access on any workspace tenant-wide.

### PowerBI 244 — Groups_GetGroupUsers

This sibling lists users in a workspace the caller belongs to, not a tenant-wide admin removal.

Choose PowerBI 244 when: the caller only needs to read who has access to a workspace it already belongs to.
Choose this operation when: the caller is an administrator revoking access on any workspace in the tenant.

### PowerBI 245 — Groups_AddGroupUser

This sibling adds a user to a workspace the caller belongs to, not a tenant-wide admin removal.

Choose PowerBI 245 when: the caller has write access to the specific workspace and wants to grant access.
Choose this operation when: the goal is to revoke access on any workspace tenant-wide as an administrator.

### PowerBI 246 — Groups_UpdateGroupUser

This sibling changes a user's access in a workspace the caller belongs to, not a tenant-wide admin removal.

Choose PowerBI 246 when: the caller has write access to a specific workspace and the principal should keep some access at a different level.
Choose this operation when: the principal should have no access at all, removed by an administrator from any workspace in the tenant.
