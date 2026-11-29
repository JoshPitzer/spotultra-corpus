---
plane: Fabric
spotultra_id: "506"
operation_id: Workspaces_GetGitOutboundPolicy
capability: fabric-networking/communication-policy/get
method: GET
path: /v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/git
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 506 — Workspaces_GetGitOutboundPolicy

## Commonly confused with

### Fabric 496 — Workspaces_GetNetworkCommunicationPolicy

Both operations are read calls, but they govern different resources: this operation governs the workspace's outbound Git integration policy at `/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/git`, while Fabric 496 governs the workspace's overall network communication policy at `/v1/workspaces/{workspaceId}/networking/communicationPolicy`.

Choose Fabric 496 when: you need the workspace's overall inbound/outbound default action, not the Git-specific policy.
Choose this operation when: you need to know whether Git integration is allowed under the workspace's outbound restriction.

### Fabric 497 — Workspaces_SetNetworkCommunicationPolicy

This operation reads the outbound Git integration policy; Fabric 497 writes a different resource entirely — the workspace's overall network communication policy at `/v1/workspaces/{workspaceId}/networking/communicationPolicy`.

Choose Fabric 497 when: you need to set the workspace's overall network communication policy.
Choose this operation when: you need to read whether Git integration is allowed under the workspace's outbound restriction.

### Fabric 498 — Workspaces_GetInboundAzureResourceRules

Both operations are read calls, but they govern different resources: this operation governs the outbound Git integration policy, while Fabric 498 governs the separate list of inbound Azure resource instance rules at `/v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/azureResources`.

Choose Fabric 498 when: you need the list of Azure resource instances allowed to reach the workspace inbound.
Choose this operation when: you need to know whether Git integration is allowed outbound for the workspace.

### Fabric 499 — Workspaces_SetInboundAzureResourceRules

This operation reads the outbound Git integration policy; Fabric 499 writes a different resource — the inbound Azure resource instance rules at `/v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/azureResources`.

Choose Fabric 499 when: you need to set which Azure resource instances are allowed to reach the workspace.
Choose this operation when: you need to read whether Git integration is allowed outbound for the workspace.

### Fabric 500 — Workspaces_GetFirewallRules

Both operations are read calls, but they govern different resources: this operation governs the outbound Git integration policy, while Fabric 500 governs the separate list of inbound IP firewall rules at `/v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/firewall`.

Choose Fabric 500 when: you need the list of IP addresses allowed to reach the workspace inbound.
Choose this operation when: you need to know whether Git integration is allowed outbound for the workspace.

### Fabric 501 — Workspaces_SetFirewallRules

This operation reads the outbound Git integration policy; Fabric 501 writes a different resource — the inbound IP firewall rules at `/v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/firewall`.

Choose Fabric 501 when: you need to set the IP addresses allowed to reach the workspace.
Choose this operation when: you need to read whether Git integration is allowed outbound for the workspace.

### Fabric 502 — Workspaces_GetOutboundCloudConnectionRules

Both operations are read calls, but they govern different resources: this operation governs the outbound Git integration policy, while Fabric 502 governs the separate list of outbound cloud connection rules at `/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/connections`.

Choose Fabric 502 when: you need the rules governing which cloud connection types and endpoints the workspace may reach outbound.
Choose this operation when: you need to know whether Git integration specifically is allowed outbound for the workspace.

### Fabric 503 — Workspaces_SetOutboundCloudConnectionRules

This operation reads the outbound Git integration policy; Fabric 503 writes a different resource — the outbound cloud connection rules at `/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/connections`.

Choose Fabric 503 when: you need to set which cloud connection types and endpoints the workspace may reach outbound.
Choose this operation when: you need to read whether Git integration is allowed outbound for the workspace.

### Fabric 504 — Workspaces_GetOutboundGatewayRules

Both operations are read calls, but they govern different resources: this operation governs the outbound Git integration policy, while Fabric 504 governs the separate list of outbound gateway rules at `/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/gateways`.

Choose Fabric 504 when: you need the list of on-premises or VNet data gateways the workspace may reach outbound.
Choose this operation when: you need to know whether Git integration is allowed outbound for the workspace.

### Fabric 505 — Workspaces_SetOutboundGatewayRules

This operation reads the outbound Git integration policy; Fabric 505 writes a different resource — the outbound gateway rules at `/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/gateways`.

Choose Fabric 505 when: you need to set which on-premises or VNet data gateways the workspace may reach outbound.
Choose this operation when: you need to read whether Git integration is allowed outbound for the workspace.

### Fabric 507 — Workspaces_SetGitOutboundPolicy

This operation and Fabric 507 act on the identical resource — the workspace's outbound Git integration policy; this one reads it, Fabric 507 overwrites it.

Choose Fabric 507 when: you need to allow or block Git integration under the workspace's outbound restriction.
Choose this operation when: you only need to read whether Git integration is currently allowed outbound for the workspace.
