---
plane: Fabric
spotultra_id: "497"
operation_id: Workspaces_SetNetworkCommunicationPolicy
capability: fabric-networking/communication-policy/set
method: PUT
path: /v1/workspaces/{workspaceId}/networking/communicationPolicy
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 497 — Workspaces_SetNetworkCommunicationPolicy

## 1. Locking down a sensitive workspace's inbound access

A security team decides a workspace holding sensitive data should no longer accept connections from the open internet. They use this operation to set the workspace's inbound default action to Deny, after which they configure specific firewall or Azure resource rules to let only approved sources back in.

## 2. Turning on outbound access protection

An administrator wants a workspace's outbound traffic restricted so it can only reach explicitly approved cloud connections and gateways. Setting the workspace's outbound default action to Deny with this operation activates outbound access protection, which is a prerequisite before the workspace's cloud connection, gateway, and Git outbound rules take effect.

## 3. Reverting a workspace to open network access

After a temporary network restriction is no longer needed, an administrator sets the workspace's inbound and outbound default actions back to Allow with this operation, restoring unrestricted public access to and from the workspace.
