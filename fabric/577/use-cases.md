---
plane: Fabric
spotultra_id: "577"
operation_id: Workspaces_DeleteWorkspaceRoleAssignment
capability: user-access/workspace-roles/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/roleAssignments/{workspaceRoleAssignmentId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 577 — Workspaces_DeleteWorkspaceRoleAssignment

## 1. Offboarding a departing employee

An employee is leaving the company and still holds a role assignment on a project workspace. Deleting that assignment removes their access to the workspace as part of the standard offboarding process.

## 2. Removing a group's access after a reorg

A department's security group previously had Viewer access to a workspace, but after a reorganization the group no longer needs it. Deleting the group's role assignment removes that access while leaving every other principal's access untouched.

## 3. Cleaning up an unused service principal's access

A service principal that used to automate a workflow against a workspace has been retired. Deleting its role assignment revokes its access to the workspace now that it's no longer needed.
