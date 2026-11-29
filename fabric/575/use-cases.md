---
plane: Fabric
spotultra_id: "575"
operation_id: Workspaces_ListWorkspaceRoleAssignments
capability: user-access/workspace-roles/list
method: GET
path: /v1/workspaces/{workspaceId}/roleAssignments
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 575 — Workspaces_ListWorkspaceRoleAssignments

## 1. Auditing who has access to a workspace

A workspace admin needs to confirm that only the intended people, groups, and service principals have a role on a sensitive workspace. Listing the workspace's role assignments shows every current principal and the exact role each one holds.

## 2. Finding an assignment before changing or removing it

An admin wants to change a specific user's workspace role or remove them entirely but first needs to find that person's workspace role assignment id. Listing the assignments and matching on the principal's display name or id surfaces the exact assignment to act on next.

## 3. Reviewing access as part of offboarding

A team lead is offboarding a departing team member and needs to check every workspace the person might still have a role on. Listing role assignments on each candidate workspace confirms whether that person currently holds a role there.
