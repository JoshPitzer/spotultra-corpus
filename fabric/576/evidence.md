---
plane: Fabric
spotultra_id: "576"
operation_id: Workspaces_AddWorkspaceRoleAssignment
capability: user-access/workspace-roles/add
method: POST
path: /v1/workspaces/{workspaceId}/roleAssignments
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 576 — Workspaces_AddWorkspaceRoleAssignment

## Spec source

`tools/sources/authoring/user-access/actions/workspace-roles.json` — the operation located by `"x-spotultra-spotultra-id": "576"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/user-access/actions/workspace-roles.json` (spec record)

- The caller must have *member* or higher workspace role. (`paths["/v1/workspaces/{workspaceId}/roleAssignments"]["post"].description`)
- Members can add members or others with lower permissions. For more information see: workspace roles. (`paths["/v1/workspaces/{workspaceId}/roleAssignments"]["post"].description`)
Required Delegated Scopes: Workspace.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/roleAssignments"]["post"].description`)
Limitations: Each workspace is limited to a maximum of 1,000 users or groups in workspace roles (Admin, Member, Contributor, Viewer). The number of users within a group is not limited. The limitation also covers external guests. (`paths["/v1/workspaces/{workspaceId}/roleAssignments"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/workspaces/add-workspace-role-assignment

Adds a workspace role assignment. To get the principal user object ID required for the request body, see Find the user object ID.
Permissions:
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/roleAssignments`.
URI parameters: `workspaceId` (path, required, uuid).
Request body (`AddWorkspaceRoleAssignmentRequest`): `principal` (required) — one of `UserPrincipal`, `ServicePrincipalPrincipal`, `GroupPrincipal`, `ServicePrincipalProfilePrincipal`, or `EntireTenantPrincipal`; `role` (required) — the `WorkspaceRole` to grant (`Admin`, `Member`, `Contributor`, `Viewer`).
Responses: 201 Created, returning the created `WorkspaceRoleAssignment` (`id`, `principal`, `role`) and a `Location` header pointing at the new assignment's URL.
The sample request sends the required `principal` (with its required `id` and `type`) and the required `role`; the sample response returns status 201 with a `Location` header and a body echoing the assignment's `id`, `principal`, and `role`.
Error codes: UnknownError (an error occurred); 429 Too Many Requests with `Retry-After`.

## Upstream change

The spec copy was brought to `platform/swagger.json` paths["/workspaces/{workspaceId}/roleAssignments"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `body.members[+principal.groupDetails.groupType]`
- `body.members[+principal.servicePrincipalDetails.aadAppId]`
- `body.members[+principal.servicePrincipalProfileDetails.parentPrincipal]`
- `body.members[+principal.userDetails.userPrincipalName]`
- `body.discriminators`
- `response.variants[201].members[+principal.groupDetails.groupType]`
- `response.variants[201].members[+principal.servicePrincipalDetails.aadAppId]`
- `response.variants[201].members[+principal.servicePrincipalProfileDetails.parentPrincipal]`
- `response.variants[201].members[+principal.userDetails.userPrincipalName]`
- `response.variants[201].discriminators`
