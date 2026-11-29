---
plane: Fabric
spotultra_id: "496"
operation_id: Workspaces_GetNetworkCommunicationPolicy
capability: fabric-networking/communication-policy/get
method: GET
path: /v1/workspaces/{workspaceId}/networking/communicationPolicy
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 496 — Workspaces_GetNetworkCommunicationPolicy

## Use this when

1. I want to check whether a workspace currently blocks inbound connections from the public internet.
2. I need to see a workspace's outbound network default before troubleshooting a data gateway or connector that suddenly stopped working.
3. I'm auditing a workspace's baseline network posture as part of a security review.
4. I need the current policy and its ETag before submitting an update to the workspace's network communication policy.
5. I want to confirm whether a workspace's inbound or outbound default action is set to Allow or Deny before deciding what more specific rules to configure.
