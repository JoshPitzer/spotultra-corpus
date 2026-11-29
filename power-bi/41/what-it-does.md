---
plane: PowerBI
spotultra_id: "41"
operation_id: Groups_DeleteUserAsAdmin
capability: user-access/workspace-users/admin-remove
method: DELETE
path: /v1.0/myorg/admin/groups/{groupId}/users/{user}
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 41 — Groups_DeleteUserAsAdmin

## Operation

DELETE `/v1.0/myorg/admin/groups/{groupId}/users/{user}` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation removes a user's, security group's, Microsoft 365 group's, or service principal's permissions from a specified Power BI workspace, called through the admin API surface. Because it uses the `/admin/` path and requires Fabric administrator rights, it can target any workspace in the tenant by id, not only workspaces the caller already belongs to. The principal to remove is identified in the path by UPN (for a user), group object ID (for a group, with `isGroup=True`), or app object ID (for a service principal).

## What it returns or changes

On success the operation changes tenant state: the identified principal no longer has any access right on the workspace identified by `groupId`, even though the calling administrator may have no membership in that workspace. An optional `profileId` query parameter identifies a specific service principal profile to remove, and the `isGroup` query parameter is required when the principal being removed is a group rather than a user. There is no response body beyond a 200 OK confirmation.

## Who can call it and at what scope

This is a tenant-wide, admin-scoped operation: it can revoke access on any workspace in the tenant, regardless of the caller's own membership in that workspace. The caller must be a Fabric administrator. The required scope is Tenant.ReadWrite.All.

## Limitations

Maximum 200 requests per hour.
