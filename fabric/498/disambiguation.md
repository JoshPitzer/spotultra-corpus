---
plane: Fabric
spotultra_id: "498"
operation_id: Workspaces_GetInboundAzureResourceRules
capability: fabric-networking/communication-policy/get
method: GET
path: /v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/azureResources
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 498 — Workspaces_GetInboundAzureResourceRules

## Commonly confused with

### Fabric 496 — Workspaces_GetNetworkCommunicationPolicy

Both operations are read calls, but they govern different resources: this operation governs inbound Azure resource instance rules at `/v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/azureResources`, while Fabric 496 governs the workspace's overall network communication policy at `/v1/workspaces/{workspaceId}/networking/communicationPolicy`.

Choose Fabric 496 when: you need the workspace's overall inbound/outbound default action, not the Azure resource instance list.
Choose this operation when: you need the list of Azure resource instances allowed to reach the workspace.

### Fabric 497 — Workspaces_SetNetworkCommunicationPolicy

This operation reads inbound Azure resource instance rules; Fabric 497 writes a different resource entirely — the workspace's overall network communication policy at `/v1/workspaces/{workspaceId}/networking/communicationPolicy`.

Choose Fabric 497 when: you need to set the workspace's overall network communication policy.
Choose this operation when: you need to read which Azure resource instances are allowed to reach the workspace.

### Fabric 499 — Workspaces_SetInboundAzureResourceRules

This operation and Fabric 499 act on the identical resource — the workspace's inbound Azure resource instance rules; this one reads the list, Fabric 499 overwrites it.

Choose Fabric 499 when: you need to set which Azure resource instances are allowed to reach the workspace.
Choose this operation when: you only need to read the current list of allowed Azure resource instances.

### Fabric 500 — Workspaces_GetFirewallRules

Both operations are read calls, but they govern different resources: this operation governs inbound Azure resource instance rules, while Fabric 500 governs the separate list of inbound IP firewall rules at `/v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/firewall`.

Choose Fabric 500 when: you need the list of IP addresses allowed to reach the workspace.
Choose this operation when: you need the list of Azure resource instances allowed to reach the workspace, not IP addresses.

### Fabric 501 — Workspaces_SetFirewallRules

This operation reads inbound Azure resource instance rules; Fabric 501 writes a different resource — the inbound IP firewall rules at `/v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/firewall`.

Choose Fabric 501 when: you need to set the IP addresses allowed to reach the workspace.
Choose this operation when: you need to read the Azure resource instances allowed to reach the workspace.

### Fabric 502 — Workspaces_GetOutboundCloudConnectionRules

Both operations are read calls, but they govern different resources: this operation governs inbound Azure resource instance rules, while Fabric 502 governs the separate list of outbound cloud connection rules at `/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/connections`.

Choose Fabric 502 when: you need the rules governing which cloud connection types and endpoints the workspace may reach outbound.
Choose this operation when: you need the inbound Azure resource instances allowed to reach the workspace.

### Fabric 503 — Workspaces_SetOutboundCloudConnectionRules

This operation reads inbound Azure resource instance rules; Fabric 503 writes a different resource — the outbound cloud connection rules at `/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/connections`.

Choose Fabric 503 when: you need to set which cloud connection types and endpoints the workspace may reach outbound.
Choose this operation when: you need to read the Azure resource instances allowed to reach the workspace.

### Fabric 504 — Workspaces_GetOutboundGatewayRules

Both operations are read calls, but they govern different resources: this operation governs inbound Azure resource instance rules, while Fabric 504 governs the separate list of outbound gateway rules at `/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/gateways`.

Choose Fabric 504 when: you need the list of on-premises or VNet data gateways the workspace may reach outbound.
Choose this operation when: you need the inbound Azure resource instances allowed to reach the workspace.

### Fabric 505 — Workspaces_SetOutboundGatewayRules

This operation reads inbound Azure resource instance rules; Fabric 505 writes a different resource — the outbound gateway rules at `/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/gateways`.

Choose Fabric 505 when: you need to set which on-premises or VNet data gateways the workspace may reach outbound.
Choose this operation when: you need to read the Azure resource instances allowed to reach the workspace.

### Fabric 506 — Workspaces_GetGitOutboundPolicy

Both operations are read calls, but they govern different resources: this operation governs inbound Azure resource instance rules, while Fabric 506 governs the separate outbound Git integration policy at `/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/git`.

Choose Fabric 506 when: you need to know whether Git integration is allowed under the workspace's outbound restriction.
Choose this operation when: you need the inbound Azure resource instances allowed to reach the workspace.

### Fabric 507 — Workspaces_SetGitOutboundPolicy

This operation reads inbound Azure resource instance rules; Fabric 507 writes a different resource — the outbound Git integration policy at `/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/git`.

Choose Fabric 507 when: you need to allow or block Git integration under the workspace's outbound restriction.
Choose this operation when: you need to read the Azure resource instances allowed to reach the workspace.
