---
plane: Fabric
spotultra_id: "501"
operation_id: Workspaces_SetFirewallRules
capability: fabric-networking/communication-policy/set
method: PUT
path: /v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/firewall
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 501 — Workspaces_SetFirewallRules

## Use this when

1. I need to add a specific IP address, IP range, or CIDR block to a workspace's inbound firewall allow list.
2. I need to remove an IP address that should no longer be allowed to reach a workspace.
3. I'm replacing a workspace's entire firewall rule set with a new list of approved networks.
4. I'm locking a workspace down to a fixed set of office or partner IP ranges after enabling its inbound restriction.
5. I need to update a workspace's firewall rules safely, using the ETag from a prior read so the change only applies if nothing else changed it first.
