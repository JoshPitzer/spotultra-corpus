---
plane: Fabric
spotultra_id: "801"
operation_id: Git_UpdateConnectionSettings
capability: deployment-lifecycle/git-connection/update-connection-settings
method: PATCH
path: /v1/workspaces/{workspaceId}/git/connectionSettings
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 801 — Git_UpdateConnectionSettings

## 1. Letting contributors switch branches

A team wants contributors to move the workspace between feature branches without asking an admin. An admin calls fabric/779 to see the current value, then calls this operation with `additionalRolesAuthorizedToChangeBranch` set to `MemberAndContributor`, and the response confirms the new value.

## 2. Locking branch changes before a release

Ahead of a release freeze, an admin calls this operation with `None` so only admins can change the connected branch. After the release they call it again with `MemberAndContributor` to restore the earlier policy.

## 3. Setting the policy during automated workspace setup

A provisioning pipeline connects a new workspace to Git with fabric/310, initializes the connection with fabric/313, and then calls this operation to set the branch-change policy the organisation uses, so every new workspace starts with the same setting.
