---
plane: Fabric
spotultra_id: "779"
operation_id: Git_GetConnectionSettings
capability: deployment-lifecycle/git-connection/get-connection-settings
method: GET
path: /v1/workspaces/{workspaceId}/git/connectionSettings
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 779 — Git_GetConnectionSettings

## 1. Checking who may switch branches before a release

Before a release, a lead wants to be sure that only admins can move the workspace to another branch. They call fabric/311 to confirm the workspace is connected to Git, then call this operation and see `additionalRolesAuthorizedToChangeBranch` set to `None`, so no change is needed.

## 2. Auditing branch-change policy across workspaces

A platform team lists workspaces with fabric/106, checks each one's Git connection with fabric/311, and for every connected workspace calls this operation to record whether members and contributors may change the branch. Workspaces that return `MemberAndContributor` are flagged for review.

## 3. Recording the setting before changing it

An admin plans to let contributors change branches during a migration. They call this operation to capture the current value, apply the change with fabric/801, and later use the recorded value to restore the original policy with fabric/801 again.
