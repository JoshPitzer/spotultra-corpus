---
plane: Fabric
spotultra_id: "500"
operation_id: Workspaces_GetFirewallRules
capability: fabric-networking/communication-policy/get
method: GET
path: /v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/firewall
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 500 — Workspaces_GetFirewallRules

## 1. Confirming an office IP is on the firewall allow list

An IT administrator wants to verify that their office's public IP address is already permitted through a workspace's IP firewall before a colleague tries to connect. This operation returns the current rule list so they can check the IP against it.

## 2. Troubleshooting a blocked connection

A user reports they can no longer reach a workspace after network restrictions were tightened. Support staff call this operation to see the current firewall rules and determine whether the user's IP address, range, or CIDR block is missing from the allow list.

## 3. Reviewing firewall configuration before an update

Before adding a new IP range or removing an outdated entry, an administrator reads the current set of firewall rules and its ETag with this operation, since the write operation replaces the full rule list.
