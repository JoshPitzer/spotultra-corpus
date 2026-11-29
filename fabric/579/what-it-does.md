---
plane: Fabric
spotultra_id: "579"
operation_id: Workspaces_UpdateWorkspaceRoleAssignment
capability: user-access/workspace-roles/update
method: PATCH
path: /v1/workspaces/{workspaceId}/roleAssignments/{workspaceRoleAssignmentId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 579 — Workspaces_UpdateWorkspaceRoleAssignment

## Operation

PATCH `/v1/workspaces/{workspaceId}/roleAssignments/{workspaceRoleAssignmentId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation changes the workspace role held by an existing role assignment, identified by its own `workspaceRoleAssignmentId`, on one specific workspace. The caller submits only the new `role` (`Admin`, `Member`, `Contributor`, or `Viewer`); the principal the assignment belongs to is not part of the request and cannot be changed by this call — only the level of access that principal already has on the workspace is adjusted.

The role assignment of the workspace's last remaining admin cannot be changed through this call, which prevents a workspace from being left without any administrator.

## What it returns or changes

On success the response returns status 200 with the updated `WorkspaceRoleAssignment` — its `id`, `principal`, and the new `role`. The tenant-state change is that the named assignment's role is replaced with the submitted value; no other assignment on the workspace is affected.

## Who can call it and at what scope

The change is scoped to the one assignment on the one workspace named in the path — it never changes assignments on any other workspace. The spec states the caller must have *admin* role on the workspace, and must hold the `Workspace.ReadWrite.All` delegated scope. Both user identities and service principal/managed identities are supported.

## Limitations

The role assignment of the workspace's last admin can't be changed. The service can return 429 Too Many Requests with a `Retry-After` header.
