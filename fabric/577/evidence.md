---
plane: Fabric
spotultra_id: "577"
operation_id: Workspaces_DeleteWorkspaceRoleAssignment
capability: user-access/workspace-roles/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/roleAssignments/{workspaceRoleAssignmentId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 577 — Workspaces_DeleteWorkspaceRoleAssignment

## Spec source

`tools/sources/authoring/user-access/actions/workspace-roles.json` — the operation located by `"x-spotultra-spotultra-id": "577"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/user-access/actions/workspace-roles.json` (spec record)

Permissions: The caller must have *admin* workspace role. (`paths["/v1/workspaces/{workspaceId}/roleAssignments/{workspaceRoleAssignmentId}"]["delete"].description`)
Required Delegated Scopes: Workspace.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/roleAssignments/{workspaceRoleAssignmentId}"]["delete"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/workspaces/delete-workspace-role-assignment

Deletes the specified workspace role assignment. The role assignment of the last admin can't be deleted.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `DELETE https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/roleAssignments/{workspaceRoleAssignmentId}`.
URI parameters: `workspaceId` (path, required, uuid); `workspaceRoleAssignmentId` (path, required, uuid) — the workspace role assignment ID.
Responses: 200 OK with no response body defined.
Error codes: UnknownError (an error occurred); 429 Too Many Requests with `Retry-After`.
Sample request deletes a specific role assignment from a workspace and returns status 200 with no body.
