---
plane: PowerBI
spotultra_id: "39"
operation_id: Groups_GetGroupUsersAsAdmin
capability: user-access/workspace-users/admin-list
method: GET
path: /v1.0/myorg/admin/groups/{groupId}/users
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 39 — Groups_GetGroupUsersAsAdmin

## 1. Auditing a workspace the admin doesn't belong to

A tenant administrator receives a report that a workspace owned by another department may have overly broad access and needs to check its membership without joining the workspace themselves. Calling this operation as an admin returns the full user list for that workspace regardless of the admin's own membership.

## 2. Investigating access during a security review

During an access-review investigation, a security team needs to confirm exactly which principals, including their Microsoft Entra graph IDs, currently have access to a specific workspace flagged for review. This admin listing surfaces the graph ID alongside each principal's access right, which the non-admin listing does not expose.

## 3. Running a tenant-wide governance sweep

A governance tool run by a tenant administrator systematically checks the user list of every workspace across the organization to look for stale or excessive access grants. Because this operation works against any workspace by id, it lets the tool inspect workspaces it has no personal membership in.
