---
plane: PowerBI
spotultra_id: "40"
operation_id: Groups_AddUserAsAdmin
capability: user-access/workspace-users/admin-add
method: POST
path: /v1.0/myorg/admin/groups/{groupId}/users
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 40 — Groups_AddUserAsAdmin

## Use this when

- You're a tenant administrator granting a user access to a workspace you don't personally belong to.
- You need to add a security group or Microsoft 365 group to any workspace in the organization as part of an access provisioning task.
- You're onboarding a service principal to a workspace owned by another team, acting under admin authority rather than that workspace's own membership.
- A governance process requires an administrator to grant access to a workspace on someone else's behalf, across the tenant.
- You're remediating an access gap identified during a review by granting the missing permission to a workspace you don't belong to.
- You need to add access to many workspaces across the tenant without first joining each one.
