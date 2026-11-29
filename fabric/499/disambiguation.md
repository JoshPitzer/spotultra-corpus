---
plane: Fabric
spotultra_id: "499"
operation_id: Workspaces_SetInboundAzureResourceRules
capability: fabric-networking/communication-policy/set
method: PUT
path: /v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/azureResources
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 499 — Workspaces_SetInboundAzureResourceRules

## Commonly confused with

### Fabric 496 — Workspaces_GetNetworkCommunicationPolicy

This operation writes inbound Azure resource instance rules; Fabric 496 reads a different resource entirely — the workspace's overall network communication policy at `/v1/workspaces/{workspaceId}/networking/communicationPolicy`.

Choose Fabric 496 when: you need to read the workspace's overall network communication policy.
Choose this operation when: you need to set which Azure resource instances are allowed to reach the workspace.

### Fabric 497 — Workspaces_SetNetworkCommunicationPolicy

Both operations are write calls, but they govern different resources: this operation governs inbound Azure resource instance rules at `/v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/azureResources`, while Fabric 497 governs the workspace's overall network communication policy at `/v1/workspaces/{workspaceId}/networking/communicationPolicy`.

Choose Fabric 497 when: you need to set the workspace's overall inbound/outbound default action, not the Azure resource instance list.
Choose this operation when: you need to set which Azure resource instances are allowed to reach the workspace.

### Fabric 498 — Workspaces_GetInboundAzureResourceRules

This operation and Fabric 498 act on the identical resource — the workspace's inbound Azure resource instance rules; this one overwrites the list, Fabric 498 reads it.

Choose Fabric 498 when: you only need to read the current list of allowed Azure resource instances.
Choose this operation when: you need to set which Azure resource instances are allowed to reach the workspace.

### Fabric 500 — Workspaces_GetFirewallRules

This operation writes inbound Azure resource instance rules; Fabric 500 reads a different resource — the inbound IP firewall rules at `/v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/firewall`.

Choose Fabric 500 when: you need to read the IP addresses allowed to reach the workspace.
Choose this operation when: you need to set which Azure resource instances are allowed to reach the workspace.

### Fabric 501 — Workspaces_SetFirewallRules

Both operations are write calls, but they govern different resources: this operation governs inbound Azure resource instance rules, while Fabric 501 governs the separate list of inbound IP firewall rules at `/v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/firewall`.

Choose Fabric 501 when: you need to set the IP addresses allowed to reach the workspace.
Choose this operation when: you need to set which Azure resource instances are allowed to reach the workspace, not IP addresses.

### Fabric 502 — Workspaces_GetOutboundCloudConnectionRules

This operation writes inbound Azure resource instance rules; Fabric 502 reads a different resource — the outbound cloud connection rules at `/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/connections`.

Choose Fabric 502 when: you need to read the rules governing which cloud connection types and endpoints the workspace may reach outbound.
Choose this operation when: you need to set which Azure resource instances are allowed to reach the workspace.

### Fabric 503 — Workspaces_SetOutboundCloudConnectionRules

Both operations are write calls, but they govern different resources: this operation governs inbound Azure resource instance rules, while Fabric 503 governs the separate list of outbound cloud connection rules at `/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/connections`.

Choose Fabric 503 when: you need to set which cloud connection types and endpoints the workspace may reach outbound.
Choose this operation when: you need to set which Azure resource instances are allowed to reach the workspace.

### Fabric 504 — Workspaces_GetOutboundGatewayRules

This operation writes inbound Azure resource instance rules; Fabric 504 reads a different resource — the outbound gateway rules at `/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/gateways`.

Choose Fabric 504 when: you need to read which on-premises or VNet data gateways the workspace may reach outbound.
Choose this operation when: you need to set which Azure resource instances are allowed to reach the workspace.

### Fabric 505 — Workspaces_SetOutboundGatewayRules

Both operations are write calls, but they govern different resources: this operation governs inbound Azure resource instance rules, while Fabric 505 governs the separate list of outbound gateway rules at `/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/gateways`.

Choose Fabric 505 when: you need to set which on-premises or VNet data gateways the workspace may reach outbound.
Choose this operation when: you need to set which Azure resource instances are allowed to reach the workspace.

### Fabric 506 — Workspaces_GetGitOutboundPolicy

This operation writes inbound Azure resource instance rules; Fabric 506 reads a different resource — the outbound Git integration policy at `/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/git`.

Choose Fabric 506 when: you need to read whether Git integration is allowed under the workspace's outbound restriction.
Choose this operation when: you need to set which Azure resource instances are allowed to reach the workspace.

### Fabric 507 — Workspaces_SetGitOutboundPolicy

Both operations are write calls, but they govern different resources: this operation governs inbound Azure resource instance rules, while Fabric 507 governs the separate outbound Git integration policy at `/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/git`.

Choose Fabric 507 when: you need to allow or block Git integration under the workspace's outbound restriction.
Choose this operation when: you need to set which Azure resource instances are allowed to reach the workspace.
