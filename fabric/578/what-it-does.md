---
plane: Fabric
spotultra_id: "578"
operation_id: Workspaces_GetWorkspaceRoleAssignment
capability: user-access/workspace-roles/get
method: GET
path: /v1/workspaces/{workspaceId}/roleAssignments/{workspaceRoleAssignmentId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 578 — Workspaces_GetWorkspaceRoleAssignment

## Operation

GET `/v1/workspaces/{workspaceId}/roleAssignments/{workspaceRoleAssignmentId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the details of one specific workspace role assignment, identified by its own `workspaceRoleAssignmentId`, on one specific workspace. The `workspaceRoleAssignmentId` is supplied as a path segment, so the caller must already know that assignment's id — typically obtained from listing the workspace's assignments or from the response of a previous add call.

This is a read-only lookup of a single, already-identified assignment: it does not enumerate the assignments that exist on the workspace, and it changes nothing.

## What it returns or changes

The response body carries the assignment's `id`, its `principal` (the Microsoft Entra user, service principal, group, service principal profile, or entire-tenant principal holding the role), and the assigned `role` (`Admin`, `Member`, `Contributor`, or `Viewer`). Nothing in the tenant is changed by this call.

## Who can call it and at what scope

Results are scoped to the one named assignment on the one workspace named in the path — it never returns information about assignments on any other workspace. The spec states the caller must have *member* or higher role on the workspace, and must hold the `Workspace.Read.All` or `Workspace.ReadWrite.All` delegated scope. Both user identities and service principal/managed identities are supported.

## Limitations

None stated beyond the standard rate limit — the service can return 429 Too Many Requests with a `Retry-After` header.
