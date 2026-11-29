---
plane: Fabric
spotultra_id: "500"
operation_id: Workspaces_GetFirewallRules
capability: fabric-networking/communication-policy/get
method: GET
path: /v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/firewall
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 500 — Workspaces_GetFirewallRules

## Spec source

`tools/sources/authoring/fabric-networking/actions/communication-policy.json` — the operation located by `"x-spotultra-spotultra-id": "500"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/fabric-networking/actions/communication-policy.json` (spec record)

- "Returns the IP firewall rules for the workspace. This API is designed to help workspace administrators view the effective IP firewall rules. This feature is currently in preview." (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/firewall"]["get"].summary`)
- Note: "This API is part of a Preview release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use." (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/firewall"]["get"].description`)
- Permissions: "The caller must have *viewer* or higher workspace role." (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/firewall"]["get"].description`)
- Required Delegated Scopes: "Workspace.Read.All or Workspace.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/firewall"]["get"].description`)
- URI parameter: `workspaceId` — "Unique identifier of the workspace whose firewall rules are being queried." (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/firewall"]["get"].parameters[0].description`)
- Response: 200 OK returns `InboundFirewallConfiguration`, an object with a `rules` array. Each rule has a `displayName` and a `value` (a single IP address, an IP range, or a CIDR block). Response carries an `ETag` header, "Use this value in a subsequent PUT call's `If-Match` header to apply optimistic concurrency control." (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/firewall"]["get"].responses["200"].description`)
- Definition note: "These rules are enforced only when the workspace's network communication policy has inbound.publicAccessRules.defaultAction set to Deny." (`definitions["workspaceNetworkingPolicy.InboundFirewallConfiguration"].description`)
- Definition note: "A maximum of 256 rules can be specified per workspace." (`definitions["workspaceNetworkingPolicy.InboundFirewallConfiguration"].properties.rules.description`)
- 429 Too Many Requests: "The service rate limit was exceeded. The server returns a `Retry-After` header indicating, in seconds, how long the client must wait before sending additional requests." (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/firewall"]["get"].responses["429"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/workspaces/get-firewall-rules

- Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
- Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/firewall`
- In the example response's `rules` array, a rule's `value` (always present, alongside `displayName`) may name one IP address, a range of addresses, or a CIDR block.
