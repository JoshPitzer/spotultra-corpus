---
plane: Fabric
spotultra_id: "575"
operation_id: Workspaces_ListWorkspaceRoleAssignments
capability: user-access/workspace-roles/list
method: GET
path: /v1/workspaces/{workspaceId}/roleAssignments
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 575 — Workspaces_ListWorkspaceRoleAssignments

## Use this when

- Someone needs to see everyone — users, groups, and service principals — who currently has a role assignment on a specific workspace.
- A workspace admin wants to confirm who currently holds the Admin role before adding or removing anyone.
- Someone is auditing workspace membership to check that only the intended people and groups have access.
- A person wants to find the workspace role assignment ID for a particular principal so they can update or remove that specific assignment.
- Someone is reviewing a workspace's access list as part of onboarding or offboarding a team.
- A person needs to page through a long list of role assignments on a busy, large workspace using a continuation token.
