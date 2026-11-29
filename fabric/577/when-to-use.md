---
plane: Fabric
spotultra_id: "577"
operation_id: Workspaces_DeleteWorkspaceRoleAssignment
capability: user-access/workspace-roles/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/roleAssignments/{workspaceRoleAssignmentId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 577 — Workspaces_DeleteWorkspaceRoleAssignment

## Use this when

- Someone is offboarding a departing team member and needs to revoke their access to a specific workspace entirely.
- A workspace owner needs to remove a security group's access to the workspace because the group's members no longer need it.
- An admin is decommissioning a service principal or managed identity that no longer needs to interact with the workspace, and wants to remove its role assignment.
- Someone made a mistake granting access to the wrong principal and needs to undo that grant.
- A team lead is cleaning up a workspace's access list by removing assignments for people or groups who are no longer part of the project.
