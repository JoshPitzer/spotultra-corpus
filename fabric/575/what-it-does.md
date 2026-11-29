---
plane: Fabric
spotultra_id: "575"
operation_id: Workspaces_ListWorkspaceRoleAssignments
capability: user-access/workspace-roles/list
method: GET
path: /v1/workspaces/{workspaceId}/roleAssignments
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 575 — Workspaces_ListWorkspaceRoleAssignments

## Operation

GET `/v1/workspaces/{workspaceId}/roleAssignments` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the list of role assignments on one specific Fabric workspace, identified by the `workspaceId` path segment. Each assignment names a principal — a Microsoft Entra user, a service principal, a security group, a service principal profile, or the entire tenant — and the workspace role that principal holds: `Admin`, `Member`, `Contributor`, or `Viewer`.

The call is read-only: it reports the assignments exactly as they currently exist for that one workspace, without creating, changing, or removing any of them. Because a workspace can have many assignments, the result is returned as a paginated collection retrievable page by page using an optional continuation token.

## What it returns or changes

Each returned assignment carries an `id` (the workspace role assignment's own identifier), a `principal` object (with the principal's `id`, `displayName`, `type`, and type-specific details such as `servicePrincipalDetails.aadAppId`), and the assigned `role`. The optional `continuationToken` query parameter fetches the next page when more assignments remain; the response likewise carries `continuationToken`/`continuationUri` only while more pages exist. Nothing in the tenant is changed by this call.

## Who can call it and at what scope

Results are scoped strictly to the one workspace named in the path — this call never returns role assignments belonging to any other workspace. The spec states the caller must have *member* or higher workspace role, and must hold the `Workspace.Read.All` or `Workspace.ReadWrite.All` delegated scope. Both user identities and service principal/managed identities are supported.

## Limitations

None stated beyond the standard rate limit — the service can return 429 Too Many Requests with a `Retry-After` header.
