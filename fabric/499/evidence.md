---
plane: Fabric
spotultra_id: "499"
operation_id: Workspaces_SetInboundAzureResourceRules
capability: fabric-networking/communication-policy/set
method: PUT
path: /v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/azureResources
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 499 — Workspaces_SetInboundAzureResourceRules

## Spec source

`tools/sources/authoring/fabric-networking/actions/communication-policy.json` — the operation located by `"x-spotultra-spotultra-id": "499"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/fabric-networking/actions/communication-policy.json` (spec record)

- "Sets the inbound Azure resource instance rules for a workspace. This API enables workspace administrators to set inbound Azure resource instance rules that control which Azure resource instances are in the allowed list for a workspace. This feature is currently in preview." (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/azureResources"]["put"].summary`)
- Note: "This API is part of a Preview release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use." (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/azureResources"]["put"].description`)
- Permissions: "The caller must have *admin* workspace role." (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/azureResources"]["put"].description`)
- Required Delegated Scopes: "Workspace.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/azureResources"]["put"].description`)
- 429 Too Many Requests: "The service rate limit was exceeded. The server returns a `Retry-After` header indicating, in seconds, how long the client must wait before sending additional requests." (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/azureResources"]["put"].responses["429"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/workspaces/set-inbound-azure-resource-rules

- Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
- Interface: `PUT https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/azureResources`
- Request Body: `rules` (`WorkspaceInboundAzureResourceRule[]`) — an array of rules, each with `displayName` and `resourceId` (the full ARM resource ID of the allowed instance).
- Response: 200 OK, no response body.
