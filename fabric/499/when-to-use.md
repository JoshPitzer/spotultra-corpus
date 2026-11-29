---
plane: Fabric
spotultra_id: "499"
operation_id: Workspaces_SetInboundAzureResourceRules
capability: fabric-networking/communication-policy/set
method: PUT
path: /v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/azureResources
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 499 — Workspaces_SetInboundAzureResourceRules

## Use this when

1. I need to add a new Azure SQL Server or Storage Account to the list of resources allowed to reach a workspace.
2. I need to remove an Azure resource instance that should no longer be trusted for inbound access to a workspace.
3. I'm rolling out a full replacement list of trusted Azure resource instances for a workspace as part of a security hardening pass.
4. I need to grant a newly provisioned Azure resource inbound access to a workspace whose network is restricted.
5. I want to revoke inbound trust from all previously allowed Azure resource instances by submitting an empty rule list.
