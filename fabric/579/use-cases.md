---
plane: Fabric
spotultra_id: "579"
operation_id: Workspaces_UpdateWorkspaceRoleAssignment
capability: user-access/workspace-roles/update
method: PATCH
path: /v1/workspaces/{workspaceId}/roleAssignments/{workspaceRoleAssignmentId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 579 — Workspaces_UpdateWorkspaceRoleAssignment

## 1. Promoting a contributor to manage the workspace

A Contributor on a project workspace has taken on responsibility for managing the workspace's content and membership day to day. Updating their existing assignment's role to Admin gives them that authority without removing and re-adding them.

## 2. Reducing a departing lead's access

A project lead is stepping back from active administration of a workspace but should keep working in it. Updating their role assignment from Admin down to Contributor or Viewer reduces their access level while keeping them on the workspace.

## 3. Correcting a role assigned by mistake

An admin notices that a new team member was accidentally given the Admin role instead of Member when they were added. Updating that existing assignment's role to Member corrects the mistake without deleting and recreating the assignment.
