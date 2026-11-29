---
plane: PowerBI
spotultra_id: "246"
operation_id: Groups_UpdateGroupUser
capability: user-access/workspace-users/update
method: PUT
path: /v1.0/myorg/groups/{groupId}/users
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 246 — Groups_UpdateGroupUser

## Operation

PUT `/v1.0/myorg/groups/{groupId}/users` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation changes the access right that an existing user, security group, Microsoft 365 group, or service principal already holds on a Power BI workspace ("group") identified by its workspace id. The caller identifies the principal (by identifier, email address, or graph id, plus its principal type) and supplies the new access right to assign.

This is a standard, non-admin workspace call: it only operates against a workspace the caller can already reach with write access, not any workspace in the tenant, and it changes an existing grant rather than creating or removing one.

## What it returns or changes

On success the operation changes tenant state: the identified principal's `groupUserAccessRight` on the workspace is replaced with the value supplied in the request body (None, Member, Admin, Contributor, or Viewer). The `principalType` (User, Group, or App) in the request identifies what kind of principal is being updated. There is no response body beyond a 200 OK confirmation.

## Who can call it and at what scope

The effect is scoped to the single workspace identified by `groupId`, which the caller must already have write access to; it does not affect any other workspace in the tenant. The required scope is Workspace.ReadWrite.All. The call can be made on behalf of a signed-in user or by a service principal profile.

## Limitations

User permissions for workspaces take time to propagate and may not be immediately reflected; the Refresh User Permissions API call can force an update. No other rate limit or restriction is stated for this operation.
