---
plane: Fabric
spotultra_id: "507"
operation_id: Workspaces_SetGitOutboundPolicy
capability: fabric-networking/communication-policy/set
method: PUT
path: /v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/git
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 507 — Workspaces_SetGitOutboundPolicy

## 1. Restoring Git sync after enabling outbound restriction

An administrator just set a workspace's outbound access to restricted and now notices Git integration has stopped syncing. They call this operation with `defaultAction` set to Allow to explicitly permit Git integration to keep reaching outbound despite the general restriction.

## 2. Locking down Git integration for a sensitive workspace

A security team wants a restricted workspace to have no Git connectivity at all, even though outbound access protection is otherwise configured with some allowances. They call this operation with `defaultAction` set to Deny to explicitly block Git integration.

## 3. Completing a workspace's outbound network policy rollout

As the last step of configuring outbound access protection for a workspace, along with cloud connection and gateway rules, an administrator sets the Git outbound policy to match the organization's intended Git access posture for that workspace.
