---
plane: Fabric
spotultra_id: "644"
operation_id: Workspaces_ListWorkspaceAccessDetails
capability: user-access/access-details/workspace
method: GET
path: /v1/admin/workspaces/{workspaceId}/users
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 644 — Workspaces_ListWorkspaceAccessDetails

## Use this when

- A tenant admin needs to see everyone with access to a specific workspace, including its Admins, Members, Contributors, and Viewers, without being a member of it.
- A tenant admin is investigating a workspace as part of a security or governance review and needs its full membership list.
- A tenant admin is preparing to reassign or archive a workspace whose original owner has left and needs to see who else still has access.
- A tenant admin is confirming whether a particular security group or service principal has any role in a workspace that belongs to another team.
- A tenant admin is auditing workspace-level roles across the organization one workspace at a time.
