---
plane: PowerBI
spotultra_id: "39"
operation_id: Groups_GetGroupUsersAsAdmin
capability: user-access/workspace-users/admin-list
method: GET
path: /v1.0/myorg/admin/groups/{groupId}/users
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 39 — Groups_GetGroupUsersAsAdmin

## Operation

GET `/v1.0/myorg/admin/groups/{groupId}/users` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns the list of users, groups, and service principals that have access to a specified Power BI workspace, called through the admin API surface. Because it is called through the `/admin/` path, it works against any workspace in the tenant that the caller specifies by id, not only workspaces the caller happens to belong to.

For each principal it reports the access level granted on that workspace, the same shape of information as the non-admin workspace-users listing, but obtained through an administrator's tenant-wide view rather than the caller's own membership.

## What it returns or changes

The response is a `GroupUsers` object wrapping a `value` array of `GroupUser` entries. Each entry includes the principal's `displayName`, `emailAddress` or `identifier`, `principalType` (User, Group, or App), `userType`, `groupUserAccessRight` (None, Member, Admin, Contributor, or Viewer), and — because this is an admin API — a `graphId` identifying the principal in Microsoft Entra, which is only available through admin calls like this one.

## Who can call it and at what scope

This is a tenant-wide, admin-scoped operation: it can return the user list for any workspace in the tenant regardless of whether the caller belongs to that workspace, not just workspaces the caller can already access. The caller must be a Fabric administrator or authenticate using a service principal; delegated permissions are supported. When authenticating via a standard delegated admin access token, the required scope is Tenant.Read.All or Tenant.ReadWrite.All; this scope must not be present when authenticating via a service principal, and a service-principal app must not have any admin-consent-required Power BI permissions configured in the Azure portal.

## Limitations

Maximum 200 requests per hour.
