---
plane: PowerBI
spotultra_id: "247"
operation_id: Groups_DeleteUserInGroup
capability: user-access/workspace-users/remove
method: DELETE
path: /v1.0/myorg/groups/{groupId}/users/{user}
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 247 — Groups_DeleteUserInGroup

## Spec source

`tools/sources/authoring/user-access/actions/workspace-users.json` — the operation located by `"x-spotultra-spotultra-id": "247"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/user-access/actions/workspace-users.json` (spec record)

Deletes the specified user permissions from the specified workspace. (`paths["/v1.0/myorg/groups/{groupId}/users/{user}"]["delete"].summary`)
Permissions: this API call can be called by a service principal profile. (`paths["/v1.0/myorg/groups/{groupId}/users/{user}"]["delete"].description`)
Required Scope: Workspace.ReadWrite.All. (`paths["/v1.0/myorg/groups/{groupId}/users/{user}"]["delete"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/groups/delete-user-in-group

Interface: `DELETE https://api.powerbi.com/v1.0/myorg/groups/{groupId}/users/{user}`, with optional query parameter `profileId` (the service principal profile ID to delete).
URI parameters: `groupId` (path, required, the workspace ID); `user` (path, required, the email address of the user or object ID of the service principal to delete); `profileId` (query, optional).
Response: 200 OK with no body.
Sample request deletes a user by email address from a workspace.
