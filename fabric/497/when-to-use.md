---
plane: Fabric
spotultra_id: "497"
operation_id: Workspaces_SetNetworkCommunicationPolicy
capability: fabric-networking/communication-policy/set
method: PUT
path: /v1/workspaces/{workspaceId}/networking/communicationPolicy
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 497 — Workspaces_SetNetworkCommunicationPolicy

## Use this when

1. I need to block a workspace from accepting inbound connections from the public internet.
2. I need to turn on outbound access protection for a workspace so its outbound connections are restricted by default.
3. I want to relax a workspace's inbound or outbound restriction back to allowing public access.
4. I'm rolling out a workspace's baseline network policy as part of onboarding it to stricter network controls.
5. I need to update a workspace's network policy safely, using the ETag from a prior read so the change only applies if nothing else changed it first.
