---
plane: Fabric
spotultra_id: "497"
operation_id: Workspaces_SetNetworkCommunicationPolicy
capability: fabric-networking/communication-policy/set
method: PUT
path: /v1/workspaces/{workspaceId}/networking/communicationPolicy
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 497 — Workspaces_SetNetworkCommunicationPolicy

## Commonly confused with

### Fabric 496 — Workspaces_GetNetworkCommunicationPolicy

This operation and Fabric 496 act on the identical resource — the workspace's overall network communication policy; this one overwrites it, Fabric 496 reads it.

Choose Fabric 496 when: you only need to read the workspace's current inbound and outbound default network actions.
Choose this operation when: you need to change the workspace's inbound or outbound default network action.

### Fabric 498 — Workspaces_GetInboundAzureResourceRules

This operation writes the workspace's overall network communication policy; Fabric 498 reads a different resource entirely — the inbound Azure resource instance rules at `/v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/azureResources`.

Choose Fabric 498 when: you need to read which Azure resource instances are allowed to reach the workspace.
Choose this operation when: you need to set the workspace's overall network communication policy.

### Fabric 499 — Workspaces_SetInboundAzureResourceRules

Both operations are write calls, but they govern different resources: this operation governs the workspace's overall network communication policy, while Fabric 499 governs the separate list of inbound Azure resource instance rules at `/v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/azureResources`.

Choose Fabric 499 when: you need to set which Azure resource instances are allowed to reach the workspace.
Choose this operation when: you need to set the workspace's overall inbound/outbound default action, not the Azure resource instance list.

### Fabric 500 — Workspaces_GetFirewallRules

This operation writes the workspace's overall network communication policy; Fabric 500 reads a different resource — the inbound IP firewall rules at `/v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/firewall`.

Choose Fabric 500 when: you need to read the IP addresses allowed to reach the workspace.
Choose this operation when: you need to set the workspace's overall network communication policy.

### Fabric 501 — Workspaces_SetFirewallRules

Both operations are write calls, but they govern different resources: this operation governs the workspace's overall network communication policy, while Fabric 501 governs the separate list of inbound IP firewall rules at `/v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/firewall`.

Choose Fabric 501 when: you need to set the IP addresses allowed to reach the workspace.
Choose this operation when: you need to set the workspace's overall inbound/outbound default action, not the IP firewall rule list.

### Fabric 502 — Workspaces_GetOutboundCloudConnectionRules

This operation writes the workspace's overall network communication policy; Fabric 502 reads a different resource — the outbound cloud connection rules at `/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/connections`.

Choose Fabric 502 when: you need to read the rules governing which cloud connection types and endpoints the workspace may reach outbound.
Choose this operation when: you need to set the workspace's overall network communication policy.

### Fabric 503 — Workspaces_SetOutboundCloudConnectionRules

Both operations are write calls, but they govern different resources: this operation governs the workspace's overall network communication policy, while Fabric 503 governs the separate list of outbound cloud connection rules at `/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/connections`.

Choose Fabric 503 when: you need to set which cloud connection types and endpoints the workspace may reach outbound.
Choose this operation when: you need to set the workspace's overall inbound/outbound default action, not the cloud connection rule list.

### Fabric 504 — Workspaces_GetOutboundGatewayRules

This operation writes the workspace's overall network communication policy; Fabric 504 reads a different resource — the outbound gateway rules at `/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/gateways`.

Choose Fabric 504 when: you need to read which on-premises or VNet data gateways the workspace may reach outbound.
Choose this operation when: you need to set the workspace's overall network communication policy.

### Fabric 505 — Workspaces_SetOutboundGatewayRules

Both operations are write calls, but they govern different resources: this operation governs the workspace's overall network communication policy, while Fabric 505 governs the separate list of outbound gateway rules at `/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/gateways`.

Choose Fabric 505 when: you need to set which on-premises or VNet data gateways the workspace may reach outbound.
Choose this operation when: you need to set the workspace's overall inbound/outbound default action, not the gateway rule list.

### Fabric 506 — Workspaces_GetGitOutboundPolicy

This operation writes the workspace's overall network communication policy; Fabric 506 reads a different resource — the outbound Git integration policy at `/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/git`.

Choose Fabric 506 when: you need to read whether Git integration is allowed under the workspace's outbound restriction.
Choose this operation when: you need to set the workspace's overall network communication policy.

### Fabric 507 — Workspaces_SetGitOutboundPolicy

Both operations are write calls, but they govern different resources: this operation governs the workspace's overall network communication policy, while Fabric 507 governs the separate outbound Git integration policy at `/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/git`.

Choose Fabric 507 when: you need to allow or block Git integration under the workspace's outbound restriction.
Choose this operation when: you need to set the workspace's overall inbound/outbound default action, not the Git-specific policy.
