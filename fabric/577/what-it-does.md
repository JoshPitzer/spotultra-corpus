---
plane: Fabric
spotultra_id: "577"
operation_id: Workspaces_DeleteWorkspaceRoleAssignment
capability: user-access/workspace-roles/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/roleAssignments/{workspaceRoleAssignmentId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 577 — Workspaces_DeleteWorkspaceRoleAssignment

## Operation

DELETE `/v1/workspaces/{workspaceId}/roleAssignments/{workspaceRoleAssignmentId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation permanently removes one specific workspace role assignment, identified by its own `workspaceRoleAssignmentId`, from one specific workspace. The principal that held the assignment — a Microsoft Entra user, service principal, group, service principal profile, or the entire tenant — loses whatever level of access that role granted on the workspace; if the principal has no other role assignment on the workspace, it loses access to the workspace entirely.

The role assignment belonging to the workspace's last remaining admin cannot be deleted through this call, which prevents a workspace from being left with no administrator.

## What it returns or changes

On success the call returns status 200 with no response body. The tenant-state change is the removal of the one named role assignment from the one named workspace; every other principal's assignment on the workspace is left unchanged.

## Who can call it and at what scope

The change is scoped to the one assignment on the one workspace named in the path — it never removes assignments from any other workspace. The spec states the caller must have *admin* workspace role, and must hold the `Workspace.ReadWrite.All` delegated scope. Both user identities and service principal/managed identities are supported.

## Limitations

The role assignment of the workspace's last admin can't be deleted. The service can return 429 Too Many Requests with a `Retry-After` header.
