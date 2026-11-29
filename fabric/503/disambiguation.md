---
plane: Fabric
spotultra_id: "503"
operation_id: Workspaces_SetOutboundCloudConnectionRules
capability: fabric-networking/communication-policy/set
method: PUT
path: /v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/connections
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 503 — Workspaces_SetOutboundCloudConnectionRules

## Commonly confused with

### Fabric 496 — Workspaces_GetNetworkCommunicationPolicy

This operation writes outbound cloud connection rules; Fabric 496 reads a different resource entirely — the workspace's overall network communication policy at `/v1/workspaces/{workspaceId}/networking/communicationPolicy`.

Choose Fabric 496 when: you need to read the workspace's overall network communication policy.
Choose this operation when: you need to set which cloud connection types and endpoints the workspace may reach outbound.

### Fabric 497 — Workspaces_SetNetworkCommunicationPolicy

Both operations are write calls, but they govern different resources: this operation governs outbound cloud connection rules at `/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/connections`, while Fabric 497 governs the workspace's overall network communication policy at `/v1/workspaces/{workspaceId}/networking/communicationPolicy`.

Choose Fabric 497 when: you need to set the workspace's overall inbound/outbound default action, not the cloud connection rule list.
Choose this operation when: you need to set which cloud connection types and endpoints the workspace may reach outbound.

### Fabric 498 — Workspaces_GetInboundAzureResourceRules

This operation writes outbound cloud connection rules; Fabric 498 reads a different resource — the inbound Azure resource instance rules at `/v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/azureResources`.

Choose Fabric 498 when: you need to read which Azure resource instances are allowed to reach the workspace inbound.
Choose this operation when: you need to set the workspace's outbound cloud connection rules.

### Fabric 499 — Workspaces_SetInboundAzureResourceRules

Both operations are write calls, but they govern different resources: this operation governs outbound cloud connection rules, while Fabric 499 governs the separate list of inbound Azure resource instance rules at `/v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/azureResources`.

Choose Fabric 499 when: you need to set which Azure resource instances are allowed to reach the workspace.
Choose this operation when: you need to set which cloud connection types and endpoints the workspace may reach outbound.

### Fabric 500 — Workspaces_GetFirewallRules

This operation writes outbound cloud connection rules; Fabric 500 reads a different resource — the inbound IP firewall rules at `/v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/firewall`.

Choose Fabric 500 when: you need to read the IP addresses allowed to reach the workspace inbound.
Choose this operation when: you need to set the workspace's outbound cloud connection rules.

### Fabric 501 — Workspaces_SetFirewallRules

Both operations are write calls, but they govern different resources: this operation governs outbound cloud connection rules, while Fabric 501 governs the separate list of inbound IP firewall rules at `/v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/firewall`.

Choose Fabric 501 when: you need to set the IP addresses allowed to reach the workspace.
Choose this operation when: you need to set which cloud connection types and endpoints the workspace may reach outbound.

### Fabric 502 — Workspaces_GetOutboundCloudConnectionRules

This operation and Fabric 502 act on the identical resource — the workspace's outbound cloud connection rules; this one overwrites the rules, Fabric 502 reads them.

Choose Fabric 502 when: you only need to read the current outbound cloud connection rules.
Choose this operation when: you need to set which cloud connection types and endpoints the workspace may reach outbound.

### Fabric 504 — Workspaces_GetOutboundGatewayRules

This operation writes outbound cloud connection rules; Fabric 504 reads a different resource — the outbound gateway rules at `/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/gateways`.

Choose Fabric 504 when: you need to read which on-premises or VNet data gateways the workspace may reach outbound.
Choose this operation when: you need to set the workspace's outbound cloud connection rules.

### Fabric 505 — Workspaces_SetOutboundGatewayRules

Both operations are write calls, but they govern different resources: this operation governs outbound cloud connection rules, while Fabric 505 governs the separate list of outbound gateway rules at `/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/gateways`.

Choose Fabric 505 when: you need to set which on-premises or VNet data gateways the workspace may reach outbound.
Choose this operation when: you need to set which cloud connection types and endpoints the workspace may reach outbound, not gateways.

### Fabric 506 — Workspaces_GetGitOutboundPolicy

This operation writes outbound cloud connection rules; Fabric 506 reads a different resource — the outbound Git integration policy at `/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/git`.

Choose Fabric 506 when: you need to read whether Git integration is allowed under the workspace's outbound restriction.
Choose this operation when: you need to set the workspace's outbound cloud connection rules.

### Fabric 507 — Workspaces_SetGitOutboundPolicy

Both operations are write calls, but they govern different resources: this operation governs outbound cloud connection rules, while Fabric 507 governs the separate outbound Git integration policy at `/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/git`.

Choose Fabric 507 when: you need to allow or block Git integration under the workspace's outbound restriction.
Choose this operation when: you need to set which cloud connection types and endpoints the workspace may reach outbound.
