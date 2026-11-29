---
plane: Fabric
spotultra_id: "579"
operation_id: Workspaces_UpdateWorkspaceRoleAssignment
capability: user-access/workspace-roles/update
method: PATCH
path: /v1/workspaces/{workspaceId}/roleAssignments/{workspaceRoleAssignmentId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 579 — Workspaces_UpdateWorkspaceRoleAssignment

## Use this when

- A workspace admin needs to promote an existing Contributor to Member or Admin because their responsibilities have grown.
- Someone needs to demote a principal from Admin to a lower role, such as Contributor or Viewer, while keeping their access to the workspace.
- A team is tightening access and wants to reduce a service principal's role without removing its access to the workspace entirely.
- An admin is correcting a role that was assigned incorrectly when the principal was first added.
- Someone is adjusting a group's level of access on a workspace as the group's purpose changes, without re-adding the group from scratch.
