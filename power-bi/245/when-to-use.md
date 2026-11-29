---
plane: PowerBI
spotultra_id: "245"
operation_id: Groups_AddGroupUser
capability: user-access/workspace-users/add
method: POST
path: /v1.0/myorg/groups/{groupId}/users
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 245 — Groups_AddGroupUser

## Use this when

- You need to give a colleague access to a Power BI workspace you own or administer.
- You want to grant a security group or Microsoft 365 group access to your workspace in one step.
- You're onboarding a service principal or app to a workspace so it can read or manage its content.
- You want to add someone as an Admin, Member, Contributor, or Viewer to a workspace you already belong to.
- You're setting up an external guest's access to a workspace you control.
- A service principal profile needs to grant workspace access to another principal on a workspace it already has write access to.
- The person names the user by email address or sign-in name. Fabric 576 makes the same grant but takes only the principal's Microsoft Entra object ID.
