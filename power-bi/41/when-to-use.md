---
plane: PowerBI
spotultra_id: "41"
operation_id: Groups_DeleteUserAsAdmin
capability: user-access/workspace-users/admin-remove
method: DELETE
path: /v1.0/myorg/admin/groups/{groupId}/users/{user}
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 41 — Groups_DeleteUserAsAdmin

## Use this when

- You're a tenant administrator revoking a user's access to a workspace you don't personally belong to.
- You need to remove a security group or Microsoft 365 group from any workspace across the organization.
- A former employee's access needs to be stripped from a workspace owned by a team the administrator isn't part of.
- You're decommissioning a service principal's access to a workspace tenant-wide, without needing membership in that workspace.
- A security incident requires an administrator to immediately cut off a guest user's access to a specific workspace.
- You're enforcing an access-review finding by removing a principal from a workspace owned by another team.
