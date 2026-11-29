---
plane: PowerBI
spotultra_id: "40"
operation_id: Groups_AddUserAsAdmin
capability: user-access/workspace-users/admin-add
method: POST
path: /v1.0/myorg/admin/groups/{groupId}/users
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 40 — Groups_AddUserAsAdmin

## 1. Granting access to a workspace the admin doesn't belong to

A tenant administrator is asked to give a new hire access to a workspace owned entirely by another department, and the admin has no membership in that workspace. This operation lets the admin grant the access right directly, without first joining the workspace.

## 2. Provisioning access as part of an onboarding workflow

An IT team runs a provisioning process that adds new employees' security group to every workspace their role requires access to, across many teams' workspaces. Because this call works tenant-wide under admin authority, the process can add the group to each workspace by id.

## 3. Remediating an access gap found during a review

A governance review finds that a service principal supporting a critical integration is missing access to one of the workspaces it needs to read, and the workspace is owned by a team other than the reviewer's own. The reviewer, acting as a Fabric administrator, grants the service principal the needed access right directly.
