---
plane: Fabric
spotultra_id: "504"
operation_id: Workspaces_GetOutboundGatewayRules
capability: fabric-networking/communication-policy/get
method: GET
path: /v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/gateways
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 504 — Workspaces_GetOutboundGatewayRules

## Spec source

`tools/sources/authoring/fabric-networking/actions/communication-policy.json` — the operation located by `"x-spotultra-spotultra-id": "504"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/fabric-networking/actions/communication-policy.json` (spec record)

- "Returns the gateway rules for the workspace enabled with Outbound Access Protection (OAP). This API helps workspace administrators view the effective outbound network communication policies enforced for on-premises and VNet data gateways. Gateway rules are returned and applied only if the workspace's network communication policy has `outbound.publicAccessRules.defaultAction` set to `Deny`. If OAP is not enabled for the workspace, the API fails because outbound connections are not being restricted." (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/gateways"]["get"].summary`, `paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/gateways"]["get"].description`)
- Permissions: "The caller must have *viewer* or higher workspace role." (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/gateways"]["get"].description`)
- Required Delegated Scopes: "Workspace.Read.All or Workspace.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/gateways"]["get"].description`)
- 429 Too Many Requests: "The service rate limit was exceeded. The server returns a `Retry-After` header indicating, in seconds, how long the client must wait before sending additional requests." (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/gateways"]["get"].responses["429"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/workspaces/get-outbound-gateway-rules

- Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
- Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/gateways`
- Response: 200 OK returns `WorkspaceOutboundGateways` — a `defaultAction` (Allow/Deny, governing gateways not explicitly listed) and an `allowedGateways` array of gateway `id` values. Response carries an `ETag` header.
- Example response: a 200 body with a top-level `defaultAction` string and an `allowedGateways` array whose entries each carry a gateway `id` (uuid).
