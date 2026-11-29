---
plane: Fabric
spotultra_id: "505"
operation_id: Workspaces_SetOutboundGatewayRules
capability: fabric-networking/communication-policy/set
method: PUT
path: /v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/gateways
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 505 — Workspaces_SetOutboundGatewayRules

## Spec source

`tools/sources/authoring/fabric-networking/actions/communication-policy.json` — the operation located by `"x-spotultra-spotultra-id": "505"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/fabric-networking/actions/communication-policy.json` (spec record)

- "Sets the gateway rules for the workspace enabled with Outbound Access Protection (OAP). This API enables workspace administrators to define, replace, or override the set of outbound network communication policies that control which on-prem /Vnet Data Gateways are to be allowed from the current workspace." (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/gateways"]["put"].summary`, `paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/gateways"]["put"].description`)
- Note: "Outbound access protection rules are only enforced if the workspace's network communication policy has `outbound.publicAccessRules.defaultAction` set to `Deny`. If OAP is not enabled on the workspace, the API fails because outbound connections are not restricted." (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/gateways"]["put"].description`)
- Note: "This API uses the PUT method and overwrites all outbound access gateways for the workspace. Always call the Get Gateway Rules operation first and provide the full policy in the request body." (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/gateways"]["put"].description`)
- Note: "If `defaultAction` is omitted from the request body, it defaults to `Allow`, which may unintentionally permit all outbound gateway connections. Always explicitly specify `defaultAction` in every PUT request body." (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/gateways"]["put"].description`)
- Permissions: "The caller must have *admin* workspace role." (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/gateways"]["put"].description`)
- Required Delegated Scopes: "Workspace.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/gateways"]["put"].description`)
- 429 Too Many Requests: "The service rate limit was exceeded. The server returns a `Retry-After` header indicating, in seconds, how long the client must wait before sending additional requests." (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/gateways"]["put"].responses["429"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/workspaces/set-outbound-gateway-rules

- Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
- Interface: `PUT https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/gateways`
- Request Body: `defaultAction` (GatewayAccessActionType) and `allowedGateways` (`GatewayAccessRuleMetadata[]`, each with an `id`).
- Response: 200 OK with an `ETag` response header.
