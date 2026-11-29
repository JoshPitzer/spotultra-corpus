---
plane: PowerBI
spotultra_id: "39"
operation_id: Groups_GetGroupUsersAsAdmin
capability: user-access/workspace-users/admin-list
method: GET
path: /v1.0/myorg/admin/groups/{groupId}/users
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 39 — Groups_GetGroupUsersAsAdmin

## Commonly confused with

### PowerBI 244 — Groups_GetGroupUsers

This sibling lists users only for workspaces the caller already belongs to, not tenant-wide as an admin.

Choose PowerBI 244 when: the caller only needs the user list of a workspace it can already reach, with no administrator role required.
Choose this operation when: the caller is a Fabric administrator (or qualifying service principal) who needs the user list of any workspace in the tenant, regardless of their own membership in it.

### PowerBI 40 — Groups_AddUserAsAdmin

This sibling adds a user as an admin action rather than listing users.

Choose PowerBI 40 when: the goal is to grant a principal access to any workspace tenant-wide.
Choose this operation when: the goal is only to read the current membership of any workspace tenant-wide, not change it.

### PowerBI 41 — Groups_DeleteUserAsAdmin

This sibling removes a user as an admin action rather than listing users.

Choose PowerBI 41 when: the goal is to revoke a principal's access to any workspace tenant-wide.
Choose this operation when: the goal is only to read the current membership of any workspace tenant-wide, not change it.

### PowerBI 245 — Groups_AddGroupUser

This sibling adds a user to a workspace the caller belongs to, not a tenant-wide admin listing.

Choose PowerBI 245 when: the caller has write access to a specific workspace and wants to grant access to it.
Choose this operation when: the caller is an administrator reading the membership of any workspace tenant-wide.

### PowerBI 246 — Groups_UpdateGroupUser

This sibling changes a user's access in a workspace the caller belongs to, not a tenant-wide admin listing.

Choose PowerBI 246 when: the caller has write access to a specific workspace and wants to change an existing user's access there.
Choose this operation when: the caller is an administrator reading the membership of any workspace tenant-wide.

### PowerBI 247 — Groups_DeleteUserInGroup

This sibling removes a user from a workspace the caller belongs to, not a tenant-wide admin listing.

Choose PowerBI 247 when: the caller has write access to a specific workspace and wants to remove a user from it.
Choose this operation when: the caller is an administrator reading the membership of any workspace tenant-wide.
