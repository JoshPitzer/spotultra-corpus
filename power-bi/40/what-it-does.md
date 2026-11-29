---
plane: PowerBI
spotultra_id: "40"
operation_id: Groups_AddUserAsAdmin
capability: user-access/workspace-users/admin-add
method: POST
path: /v1.0/myorg/admin/groups/{groupId}/users
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 40 — Groups_AddUserAsAdmin

## Operation

POST `/v1.0/myorg/admin/groups/{groupId}/users` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation grants a user, security group, Microsoft 365 group, or service principal a specified access right to a Power BI workspace, called through the admin API surface. Because it uses the `/admin/` path and requires Fabric administrator rights, it can target any workspace in the tenant by id, not only workspaces the caller already belongs to. Only these four principal types are supported by this call.

## What it returns or changes

On success the operation changes tenant state: the specified principal is granted the requested `groupUserAccessRight` (None, Member, Admin, Contributor, or Viewer) on the workspace identified by `groupId`, even though the calling administrator may have no membership in that workspace. The request body's `principalType` (User, Group, or App) determines what kind of principal is being added, and `identifier`/`emailAddress`/`graphId` identify which one. There is no response body beyond a 200 OK confirmation.

## Who can call it and at what scope

This is a tenant-wide, admin-scoped operation: it can grant access on any workspace in the tenant, regardless of the caller's own membership in that workspace. The caller must be a Fabric administrator. The required scope is Tenant.ReadWrite.All.

## Limitations

Maximum 200 requests per hour. Each workspace is limited to a maximum of 1,000 users or groups holding workspace roles (Admin, Member, Contributor, Viewer); the number of individual users within an added group is not counted against this limit, and the limit also covers external guests.
