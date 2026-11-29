---
plane: Fabric
spotultra_id: "579"
operation_id: Workspaces_UpdateWorkspaceRoleAssignment
capability: user-access/workspace-roles/update
method: PATCH
path: /v1/workspaces/{workspaceId}/roleAssignments/{workspaceRoleAssignmentId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 579 — Workspaces_UpdateWorkspaceRoleAssignment

## Spec source

`tools/sources/authoring/user-access/actions/workspace-roles.json` — the operation located by `"x-spotultra-spotultra-id": "579"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/user-access/actions/workspace-roles.json` (spec record)

Permissions: The caller must have *admin* role on the workspace. (`paths["/v1/workspaces/{workspaceId}/roleAssignments/{workspaceRoleAssignmentId}"]["patch"].description`)
Required Delegated Scopes: Workspace.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/roleAssignments/{workspaceRoleAssignmentId}"]["patch"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/workspaces/update-workspace-role-assignment

Updates a workspace role assignment. The role assignment of the last admin can't be changed.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `PATCH https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/roleAssignments/{workspaceRoleAssignmentId}`.
URI parameters: `workspaceId` (path, required, uuid); `workspaceRoleAssignmentId` (path, required, uuid).
Request body (`UpdateWorkspaceRoleAssignmentRequest`): `role` (required) — the new `WorkspaceRole` for the principal (`Admin`, `Member`, `Contributor`, `Viewer`). The principal itself is not part of the request body and cannot be changed by this call.
Responses: 200 OK, returning the updated `WorkspaceRoleAssignment` (`id`, `principal`, `role`).
The sample request body carries only the required `role`; the sample 200 response shows the same assignment `id` and `principal` with the new `role`, including the principal's `displayName` and `userDetails.userPrincipalName`.
Error codes: UnknownError (an error occurred); 429 Too Many Requests with `Retry-After`.

## Upstream change

The spec copy was brought to `platform/swagger.json` paths["/workspaces/{workspaceId}/roleAssignments/{workspaceRoleAssignmentId}"].patch in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+principal.groupDetails.groupType]`
- `response.variants[200].members[+principal.servicePrincipalDetails.aadAppId]`
- `response.variants[200].members[+principal.servicePrincipalProfileDetails.parentPrincipal]`
- `response.variants[200].members[+principal.userDetails.userPrincipalName]`
- `response.variants[200].discriminators`
