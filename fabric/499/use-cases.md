---
plane: Fabric
spotultra_id: "499"
operation_id: Workspaces_SetInboundAzureResourceRules
capability: fabric-networking/communication-policy/set
method: PUT
path: /v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/azureResources
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 499 — Workspaces_SetInboundAzureResourceRules

## 1. Granting a new Azure SQL Server inbound trust

A data engineer provisions a new Azure SQL Server that needs to reach a workspace whose inbound access is restricted. They call this operation with the server's ARM resource ID added to the rule list so the workspace accepts inbound connections from it.

## 2. Removing a decommissioned resource from the trust list

A workspace administrator retires an old storage account and needs it removed from the workspace's inbound trust boundary. They submit the updated rule list, omitting the retired resource's entry, so it can no longer reach the workspace.

## 3. Replacing the entire inbound Azure resource allow list

As part of a periodic access review, a security team rebuilds a workspace's inbound Azure resource trust list from scratch, submitting a fresh set of approved resource instances that replaces everything previously configured.
