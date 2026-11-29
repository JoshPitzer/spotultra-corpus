---
plane: PowerBI
spotultra_id: "41"
operation_id: Groups_DeleteUserAsAdmin
capability: user-access/workspace-users/admin-remove
method: DELETE
path: /v1.0/myorg/admin/groups/{groupId}/users/{user}
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 41 — Groups_DeleteUserAsAdmin

## 1. Revoking access on a workspace the admin doesn't belong to

A tenant administrator is told a former contractor still has access to a workspace owned by a team the admin has no membership in, and needs it removed immediately. This operation lets the admin revoke that access directly by workspace and user identifier.

## 2. Responding to a security incident

A security team investigating a compromised account needs to immediately strip that account's access from a specific workspace flagged as sensitive, regardless of which team owns the workspace. Removing the user as an administrator cuts off access without delay.

## 3. Enforcing an access-review finding across teams

An access review flags a security group that should no longer have access to a particular workspace owned by another department. As a Fabric administrator, the reviewer removes the group's access directly, using `isGroup=True` to identify it as a group rather than an individual user.
