---
plane: PowerBI
spotultra_id: "245"
operation_id: Groups_AddGroupUser
capability: user-access/workspace-users/add
method: POST
path: /v1.0/myorg/groups/{groupId}/users
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 245 — Groups_AddGroupUser

## 1. Onboarding a new team member to a workspace

A workspace owner has a new colleague joining the team and wants them to be able to view and edit reports in the workspace right away. Adding the colleague with the appropriate access right grants that access in a single call.

## 2. Granting a service principal access for an integration

A developer building an automation against Power BI needs their app's service principal to have access to a specific workspace before it can read or manage content there. Adding the service principal as an App principal with the needed access right unblocks the integration.

## 3. Extending access to a whole security group

An administrator of a workspace wants everyone in an existing security group to have Viewer access without adding each person individually. Adding the group as a Group principal with Viewer access grants that access to all its members at once.
