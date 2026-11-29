---
plane: PowerBI
spotultra_id: "40"
operation_id: Groups_AddUserAsAdmin
capability: user-access/workspace-users/admin-add
method: POST
path: /v1.0/myorg/admin/groups/{groupId}/users
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 40 — Groups_AddUserAsAdmin

## Commonly confused with

### PowerBI 245 — Groups_AddGroupUser

This sibling adds a user only to a workspace the caller already belongs to, not tenant-wide as an admin.

Choose PowerBI 245 when: the caller already has write access to the specific workspace being granted, with no administrator role required.
Choose this operation when: the caller is a Fabric administrator granting access to any workspace in the tenant, regardless of their own membership in it.

### PowerBI 39 — Groups_GetGroupUsersAsAdmin

This sibling lists users as an admin action rather than adding one.

Choose PowerBI 39 when: the goal is only to read the current membership of any workspace tenant-wide.
Choose this operation when: the goal is to grant new access to any workspace tenant-wide.

### PowerBI 41 — Groups_DeleteUserAsAdmin

This sibling removes a user as an admin action rather than adding one.

Choose PowerBI 41 when: the goal is to revoke a principal's access to any workspace tenant-wide.
Choose this operation when: the goal is to grant new access to any workspace tenant-wide.

### PowerBI 244 — Groups_GetGroupUsers

This sibling lists users in a workspace the caller belongs to, not a tenant-wide admin add.

Choose PowerBI 244 when: the caller only needs to read who has access to a workspace it already belongs to.
Choose this operation when: the caller is an administrator granting access to any workspace in the tenant.

### PowerBI 246 — Groups_UpdateGroupUser

This sibling changes an existing user's access in a workspace the caller belongs to, not a tenant-wide admin add.

Choose PowerBI 246 when: the caller has write access to a specific workspace and the principal already has access that needs to change.
Choose this operation when: the principal has no access yet and the caller is an administrator granting it on any workspace in the tenant.

### PowerBI 247 — Groups_DeleteUserInGroup

This sibling removes a user from a workspace the caller belongs to, not a tenant-wide admin add.

Choose PowerBI 247 when: the caller has write access to a specific workspace and wants to remove a user from it.
Choose this operation when: the goal is to grant new access to any workspace tenant-wide as an administrator.
