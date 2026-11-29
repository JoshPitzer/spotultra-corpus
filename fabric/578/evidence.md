---
plane: Fabric
spotultra_id: "578"
operation_id: Workspaces_GetWorkspaceRoleAssignment
capability: user-access/workspace-roles/get
method: GET
path: /v1/workspaces/{workspaceId}/roleAssignments/{workspaceRoleAssignmentId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 578 — Workspaces_GetWorkspaceRoleAssignment

## Spec source

`tools/sources/authoring/user-access/actions/workspace-roles.json` — the operation located by `"x-spotultra-spotultra-id": "578"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/user-access/actions/workspace-roles.json` (spec record)

Returns information of a workspace role assignment. (`paths["/v1/workspaces/{workspaceId}/roleAssignments/{workspaceRoleAssignmentId}"]["get"].summary`)
Permissions: The caller must have *member* or higher role on the workspace. (`paths["/v1/workspaces/{workspaceId}/roleAssignments/{workspaceRoleAssignmentId}"]["get"].description`)
Required Delegated Scopes: Workspace.Read.All or Workspace.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/roleAssignments/{workspaceRoleAssignmentId}"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/workspaces/get-workspace-role-assignment

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/roleAssignments/{workspaceRoleAssignmentId}`.
URI parameters: `workspaceId` (path, required, uuid); `workspaceRoleAssignmentId` (path, required, uuid) — the workspace role assignment ID.
Response type `WorkspaceRoleAssignment` (200 OK): `id`, `principal` (a `User`, `ServicePrincipal`, `Group`, `ServicePrincipalProfile`, or `EntireTenant` principal), `role` (`Admin`, `Member`, `Contributor`, `Viewer`).
The sample 200 response is a single `WorkspaceRoleAssignment` with the always-present `id`, `role`, and `principal` (`id` and `type`).
Error codes: UnknownError (an error occurred); 429 Too Many Requests with `Retry-After`.

## Upstream change

The spec copy was brought to `platform/swagger.json` paths["/workspaces/{workspaceId}/roleAssignments/{workspaceRoleAssignmentId}"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+principal.groupDetails.groupType]`
- `response.variants[200].members[+principal.servicePrincipalDetails.aadAppId]`
- `response.variants[200].members[+principal.servicePrincipalProfileDetails.parentPrincipal]`
- `response.variants[200].members[+principal.userDetails.userPrincipalName]`
- `response.variants[200].discriminators`
