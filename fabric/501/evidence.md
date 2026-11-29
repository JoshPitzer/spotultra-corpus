---
plane: Fabric
spotultra_id: "501"
operation_id: Workspaces_SetFirewallRules
capability: fabric-networking/communication-policy/set
method: PUT
path: /v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/firewall
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 501 — Workspaces_SetFirewallRules

## Spec source

`tools/sources/authoring/fabric-networking/actions/communication-policy.json` — the operation located by `"x-spotultra-spotultra-id": "501"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/fabric-networking/actions/communication-policy.json` (spec record)

- "Sets the IP firewall rules for the workspace. This API enables workspace administrators to set IP firewall rules that control which IP addresses are to be allowed to connect to the workspace. This feature is currently in preview." (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/firewall"]["put"].summary`)
- Note: "This API is part of a Preview release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use." (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/firewall"]["put"].description`)
- Note: "Firewall rules are only enforced if the workspace's network communication policy has inbound.publicAccessRules.defaultAction set to Deny. If public access is not blocked on workspace, API calls to this workspace will not be restricted." (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/firewall"]["put"].description`)
- Note: "This API uses the PUT method and will overwrite all IP firewall rules for the workspace. Always run Get first and provide all IP firewall rules in the request body." (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/firewall"]["put"].description`)
- Permissions: "The caller must have *admin* workspace role." (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/firewall"]["put"].description`)
- Required Delegated Scopes: "Workspace.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/firewall"]["put"].description`)
- Request Body: `rules` (`FirewallRule[]`) — each with `displayName` and `value` (single IP, IP range, or CIDR block); "A maximum of 256 rules can be specified per workspace." (`definitions["workspaceNetworkingPolicy.InboundFirewallConfiguration"].properties.rules.description`)
- Response: "Request completed successfully and has no content in the response body," (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/firewall"]["put"].responses["200"].description`) with an `ETag` header — "The new ETag of the firewall configuration after the update. Use this value in a subsequent PUT call's `If-Match` header to apply optimistic concurrency control." (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/firewall"]["put"].responses["200"].description`)
- 429 Too Many Requests: "The service rate limit was exceeded. The server returns a `Retry-After` header indicating, in seconds, how long the client must wait before sending additional requests." (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/firewall"]["put"].responses["429"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/workspaces/set-firewall-rules

- Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
- Interface: `PUT https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/firewall`
