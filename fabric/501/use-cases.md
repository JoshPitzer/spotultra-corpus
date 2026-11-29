---
plane: Fabric
spotultra_id: "501"
operation_id: Workspaces_SetFirewallRules
capability: fabric-networking/communication-policy/set
method: PUT
path: /v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/firewall
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 501 — Workspaces_SetFirewallRules

## 1. Allowing a new office network through the firewall

A company opens a new office and needs its public IP range added to a workspace's firewall so staff there can reach the workspace. An administrator submits an updated rule list including the new office's CIDR block.

## 2. Revoking access after an IP range changes

A partner's public IP address changes and the old entry should no longer be trusted. An administrator submits a new rule list that omits the outdated IP address, closing off inbound access from it.

## 3. Rolling out a full firewall allow list after enabling inbound restriction

Right after a workspace's inbound default action is set to Deny, an administrator immediately submits the complete list of trusted IP addresses and ranges so authorized users are not accidentally locked out.
