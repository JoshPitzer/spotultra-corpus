---
plane: Fabric
spotultra_id: "575"
operation_id: Workspaces_ListWorkspaceRoleAssignments
capability: user-access/workspace-roles/list
method: GET
path: /v1/workspaces/{workspaceId}/roleAssignments
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 575 — Workspaces_ListWorkspaceRoleAssignments

## Spec source

`tools/sources/authoring/user-access/actions/workspace-roles.json` — the operation located by `"x-spotultra-spotultra-id": "575"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/user-access/actions/workspace-roles.json` (spec record)

Permissions: The caller must have *member* or higher workspace role. (`paths["/v1/workspaces/{workspaceId}/roleAssignments"]["get"].description`)
Required Delegated Scopes: Workspace.Read.All or Workspace.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/roleAssignments"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/workspaces/list-workspace-role-assignments

Returns a list of workspace role assignments. This API supports pagination.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/roleAssignments`, with optional query parameter `continuationToken`.
URI parameters: `workspaceId` (path, required, uuid); `continuationToken` (query, optional, string).
Response type `WorkspaceRoleAssignments`: `value` (array of `WorkspaceRoleAssignment`), `continuationToken`, `continuationUri` (both removed once there are no more records).
`WorkspaceRoleAssignment` fields: `id` (the workspace role assignment ID), `principal` (a `User`, `ServicePrincipal`, `Group`, `ServicePrincipalProfile`, or `EntireTenant` principal, each with `id`, `displayName`, `type`, and type-specific details), `role` (`Admin`, `Member`, `Contributor`, or `Viewer`).
The sample 200 response returns a `value` array of `WorkspaceRoleAssignment` objects, each with `id`, `role` and a `principal` carrying `id`, `displayName`, `type` and the details member for that type (for a service principal, `servicePrincipalDetails.aadAppId`).
Error codes: UnknownError (an error occurred); 429 Too Many Requests with `Retry-After`.

## Upstream change

The spec copy was brought to `platform/swagger.json` paths["/workspaces/{workspaceId}/roleAssignments"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+principal.groupDetails.groupType]`
- `response.variants[200].members[value].items.members[+principal.servicePrincipalDetails.aadAppId]`
- `response.variants[200].members[value].items.members[+principal.servicePrincipalProfileDetails.parentPrincipal]`
- `response.variants[200].members[value].items.members[+principal.userDetails.userPrincipalName]`
- `response.variants[200].discriminators`
