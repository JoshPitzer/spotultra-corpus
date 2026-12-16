---
plane: Fabric
spotultra_id: "576"
operation_id: Workspaces_AddWorkspaceRoleAssignment
capability: user-access/workspace-roles/add
method: POST
path: /v1/workspaces/{workspaceId}/roleAssignments
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 576 — Workspaces_AddWorkspaceRoleAssignment

## Operation

POST `/v1/workspaces/{workspaceId}/roleAssignments` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation grants a new role assignment on one specific Fabric workspace, identified by the `workspaceId` path segment. The caller submits a principal — a Microsoft Entra user, a service principal, a security group, a service principal profile, or the entire tenant — together with the workspace role to grant that principal: `Admin`, `Member`, `Contributor`, or `Viewer`. The principal is given by its Microsoft Entra object ID. To add a user by sign-in name (email address), PowerBI 245 (`Groups_AddGroupUser`) makes the same grant on the Power BI plane. A workspace role grants access across the workspace. For access to just one item, use the item’s Share action in the Fabric portal.

This creates a brand-new assignment; it does not modify or replace any role the principal or any other principal already holds on the workspace.

## What it returns or changes

On success the response returns status 201 Created, a `Location` header pointing at the new assignment's URL, and a body containing the created `WorkspaceRoleAssignment` — its own `id`, the `principal`, and the assigned `role`. The tenant-state change is the addition of exactly one new role assignment to the named workspace; every other principal's existing role on the workspace is unaffected.

## Who can call it and at what scope

The change is scoped to the one workspace named in the path — it never grants access to any other workspace. The spec states the caller must have *member* or higher workspace role, and that members can add members or others with lower permissions; the caller must hold the `Workspace.ReadWrite.All` delegated scope. Both user identities and service principal/managed identities are supported.

## Limitations

Each workspace is limited to a maximum of 1,000 users or groups in workspace roles (Admin, Member, Contributor, Viewer); the number of users within a group is not limited, and the limitation also covers external guests. The service can return 429 Too Many Requests with a `Retry-After` header.
