---
plane: PowerBI
spotultra_id: "39"
operation_id: Groups_GetGroupUsersAsAdmin
capability: user-access/workspace-users/admin-list
method: GET
path: /v1.0/myorg/admin/groups/{groupId}/users
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 39 — Groups_GetGroupUsersAsAdmin

## Use this when

- You're a tenant administrator investigating who has access to a workspace you don't personally belong to.
- You need to audit the membership of any workspace in the organization, not just ones you're a member of.
- You want to pull the Microsoft Entra graph ID of each principal with access to a workspace, which only the admin listing exposes.
- You're running a compliance sweep across workspaces owned by other teams and need each one's current user list.
- A service principal used by a tenant-level governance tool needs to inspect who has access to a specific workspace anywhere in the tenant.
- You need to confirm access rights on a workspace as part of investigating a security or access-review incident, without needing membership in that workspace yourself.
