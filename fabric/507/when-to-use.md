---
plane: Fabric
spotultra_id: "507"
operation_id: Workspaces_SetGitOutboundPolicy
capability: fabric-networking/communication-policy/set
method: PUT
path: /v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/git
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 507 — Workspaces_SetGitOutboundPolicy

## Use this when

1. I need to allow Git integration to keep working in a workspace whose outbound access I've just restricted.
2. I'm restoring Git sync for a workspace that lost it after outbound access protection was turned on.
3. I need to explicitly block Git integration from reaching outbound in a workspace that already restricts outbound access.
4. I'm configuring a restricted workspace's Git outbound exception as part of setting up its full network policy.
5. I need to update a workspace's Git outbound policy safely, using the ETag from a prior read so the change only applies if nothing else changed it first.
