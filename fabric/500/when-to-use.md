---
plane: Fabric
spotultra_id: "500"
operation_id: Workspaces_GetFirewallRules
capability: fabric-networking/communication-policy/get
method: GET
path: /v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/firewall
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 500 — Workspaces_GetFirewallRules

## Use this when

1. I want to see which IP addresses or IP ranges are allowed to reach a workspace.
2. I need to confirm whether a specific office or VPN IP address is already on a workspace's firewall allow list.
3. I'm troubleshooting why a user or service from a particular network can't reach a workspace and need to check the current firewall rules.
4. I'm auditing a workspace's IP firewall configuration as part of a network security review.
5. I need the current firewall rules and ETag before adding, removing, or replacing entries.
