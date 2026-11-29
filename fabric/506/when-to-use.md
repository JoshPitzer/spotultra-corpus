---
plane: Fabric
spotultra_id: "506"
operation_id: Workspaces_GetGitOutboundPolicy
capability: fabric-networking/communication-policy/get
method: GET
path: /v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/git
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 506 — Workspaces_GetGitOutboundPolicy

## Use this when

1. I want to check whether Git integration is currently allowed to work in a workspace whose outbound access is restricted.
2. I'm troubleshooting why Git integration suddenly stopped syncing for a workspace and want to see its current outbound Git policy.
3. I'm auditing whether Git integration exceptions have been granted for workspaces with restricted outbound access.
4. I need the current Git outbound policy and ETag before changing it.
5. I want to confirm a workspace's Git integration is properly allowed after enabling outbound access protection.
