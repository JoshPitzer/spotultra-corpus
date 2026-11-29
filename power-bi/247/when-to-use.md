---
plane: PowerBI
spotultra_id: "247"
operation_id: Groups_DeleteUserInGroup
capability: user-access/workspace-users/remove
method: DELETE
path: /v1.0/myorg/groups/{groupId}/users/{user}
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 247 — Groups_DeleteUserInGroup

## Use this when

- Someone should no longer have any access to a Power BI workspace you manage.
- A team member has left the project and their workspace access needs to be revoked entirely.
- A service principal's access to your workspace is no longer needed and should be cut off.
- You need to remove a specific service principal profile from a workspace used for multi-tenant embedding.
- You're cleaning up a workspace's membership by removing people who should never have had access.
- An external guest's access to your workspace needs to be revoked.
