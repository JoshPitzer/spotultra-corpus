---
plane: PowerBI
spotultra_id: "244"
operation_id: Groups_GetGroupUsers
capability: user-access/workspace-users/list
method: GET
path: /v1.0/myorg/groups/{groupId}/users
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 244 — Groups_GetGroupUsers

## Operation

GET `/v1.0/myorg/groups/{groupId}/users` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns the list of users, groups, and service principals that currently have access to a specific Power BI workspace ("group"), identified by its workspace id in the path. For each principal it reports the access level granted on that workspace.

The result set can optionally be paged manually with `$top` (return only the first n results) and `$skip` (skip the first n results).

This is a standard, non-admin workspace call: the caller reads the user list of a workspace it can already reach, rather than any workspace in the tenant. It can be called by a signed-in user or by a service principal profile.

## What it returns or changes

The response is a `GroupUsers` object wrapping a `value` array of `GroupUser` entries. Each entry includes the principal's `displayName`, `emailAddress` or `identifier`, `principalType` (User, Group, or App), `userType`, and the `groupUserAccessRight` granted on the workspace (None, Member, Admin, Contributor, or Viewer). Service-principal entries can also carry a `profile` object relevant to Power BI Embedded multi-tenancy scenarios. `$top` and `$skip` change how many and which users appear in the response, not the fields returned per user.

## Who can call it and at what scope

Results are caller-scoped: this operation only returns the users of the one workspace identified by `groupId`, and the caller must already have access to that workspace. It is not a tenant-wide listing and requires no administrator role. The required scope is Workspace.Read.All or Workspace.ReadWrite.All. It can be called on behalf of a signed-in user or by a service principal profile.

## Limitations

User permissions for workspaces take time to propagate and may not be immediately reflected in the results; the Refresh User Permissions API call can be used to force an update. No rate limit is stated for this operation beyond the manual `$top`/`$skip` paging parameters.
