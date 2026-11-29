---
plane: Fabric
spotultra_id: "578"
operation_id: Workspaces_GetWorkspaceRoleAssignment
capability: user-access/workspace-roles/get
method: GET
path: /v1/workspaces/{workspaceId}/roleAssignments/{workspaceRoleAssignmentId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 578 — Workspaces_GetWorkspaceRoleAssignment

## 1. Confirming an assignment right after creating it

An automation script just added a new workspace role assignment and received back its id. Getting the assignment by that id confirms it was recorded with the correct principal and role before the script moves on.

## 2. Checking one assignment during a support investigation

A support engineer is told that a particular workspace role assignment id is causing unexpected access, and needs to see exactly which principal and role that assignment refers to without pulling the entire workspace's assignment list.

## 3. Verifying an assignment before updating it

An admin is about to change a specific assignment's role and wants to first confirm the assignment's current role and principal, to make sure the right assignment is being changed.
