---
plane: PowerBI
spotultra_id: "244"
operation_id: Groups_GetGroupUsers
capability: user-access/workspace-users/list
method: GET
path: /v1.0/myorg/groups/{groupId}/users
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 244 — Groups_GetGroupUsers

## Use this when

- You want to see everyone who currently has access to a Power BI workspace you belong to.
- You need to check what access level (Admin, Member, Contributor, or Viewer) a particular person or app has on one of your workspaces.
- You're auditing a workspace's membership before making changes to who can see or edit its content.
- You want to confirm that a user or service principal you recently added actually shows up with the right access right.
- You need the current list of workspace members and their access rights before deciding who to add, promote, or remove.
- A service principal profile needs to read the current user list of a workspace it has been granted access to.
- You want to page through a large workspace's user list using skip/top style paging.
