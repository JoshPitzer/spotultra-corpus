---
plane: Fabric
spotultra_id: "506"
operation_id: Workspaces_GetGitOutboundPolicy
capability: fabric-networking/communication-policy/get
method: GET
path: /v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/git
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 506 — Workspaces_GetGitOutboundPolicy

## 1. Diagnosing a broken Git sync

A developer notices that source control sync stopped working for a workspace after outbound network restrictions were tightened. Support staff call this operation to see whether the workspace's Git outbound policy is set to Deny, which would explain the failure.

## 2. Confirming Git integration is exempted from an outbound restriction

An administrator recently restricted a workspace's outbound access and wants to confirm that Git integration was explicitly allowed as an exception, rather than being silently blocked along with everything else.

## 3. Auditing Git access across restricted workspaces

A platform team reviewing several outbound-restricted workspaces calls this operation on each one to compile a list of which workspaces currently permit Git integration and which do not.
