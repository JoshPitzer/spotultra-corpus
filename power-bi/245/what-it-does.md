---
plane: PowerBI
spotultra_id: "245"
operation_id: Groups_AddGroupUser
capability: user-access/workspace-users/add
method: POST
path: /v1.0/myorg/groups/{groupId}/users
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 245 — Groups_AddGroupUser

## Operation

POST `/v1.0/myorg/groups/{groupId}/users` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation grants a user, security group, Microsoft 365 group, or service principal a specified access right to a Power BI workspace ("group") identified by its workspace id. The caller supplies the principal to add (by email address, identifier, or graph id, along with its principal type) and the access right to grant. Workspace membership grants access across the workspace. For a grant limited to one semantic model, use Power BI 192 (`Datasets_PostDatasetUserInGroup`).

This is a standard, non-admin workspace call: it only works against a workspace the caller can already reach with write access, not any workspace in the tenant.

## What it returns or changes

On success the operation changes tenant state: the specified principal is granted the requested `groupUserAccessRight` (None, Member, Admin, Contributor, or Viewer) on the workspace. The request body's `principalType` (User, Group, or App) determines what kind of principal is being added, and `identifier`/`emailAddress`/`graphId` identify which one. There is no response body beyond a 200 OK confirmation.

## Who can call it and at what scope

The effect is scoped to the single workspace identified by `groupId`, which the caller must already have write access to; it does not grant access to any other workspace in the tenant. The required scope is Workspace.ReadWrite.All. The call can be made on behalf of a signed-in user or by a service principal profile.

## Limitations

User permissions for workspaces take time to propagate and may not be immediately reflected; the Refresh User Permissions API call can force an update. Each workspace is limited to a maximum of 1,000 users or groups holding workspace roles (Admin, Member, Contributor, Viewer); the number of individual users within an added group is not counted against this limit, and the limit also covers external guests.
