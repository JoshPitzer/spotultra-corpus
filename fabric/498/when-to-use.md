---
plane: Fabric
spotultra_id: "498"
operation_id: Workspaces_GetInboundAzureResourceRules
capability: fabric-networking/communication-policy/get
method: GET
path: /v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/azureResources
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 498 — Workspaces_GetInboundAzureResourceRules

## Use this when

1. I want to see which Azure SQL servers, storage accounts, or other Azure resource instances are currently trusted to reach this workspace.
2. I need to confirm a specific Azure resource is already on the workspace's inbound allow list before troubleshooting a connectivity issue.
3. I'm reviewing a workspace's inbound trust configuration as part of a network security audit.
4. I need the current list of inbound Azure resource instance rules before adding or removing an entry.
5. I want to check whether a workspace's inbound access from Azure resources has been narrowed to a specific allow list.
