---
plane: PowerBI
spotultra_id: "246"
operation_id: Groups_UpdateGroupUser
capability: user-access/workspace-users/update
method: PUT
path: /v1.0/myorg/groups/{groupId}/users
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 246 — Groups_UpdateGroupUser

## Use this when

- Someone on your workspace needs a higher or lower access level than they currently have.
- You want to promote a Contributor or Viewer to Admin or Member on a workspace you already manage.
- You need to downgrade a departing team member's access without removing them from the workspace entirely.
- A service principal's access right on your workspace needs to change as its role in an integration changes.
- You want to change the access level a security group or Microsoft 365 group already holds on your workspace.
- You're correcting an access level that was set incorrectly when a user was first added.
