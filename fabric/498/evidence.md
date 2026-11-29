---
plane: Fabric
spotultra_id: "498"
operation_id: Workspaces_GetInboundAzureResourceRules
capability: fabric-networking/communication-policy/get
method: GET
path: /v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/azureResources
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 498 — Workspaces_GetInboundAzureResourceRules

## Spec source

`tools/sources/authoring/fabric-networking/actions/communication-policy.json` — the operation located by `"x-spotultra-spotultra-id": "498"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/fabric-networking/actions/communication-policy.json` (spec record)

- "Returns the inbound Azure resource instance rules for a workspace. This API is designed to help workspace administrators view the effective inbound Azure resource instance rules in their workspace settings. This feature is currently in preview." (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/azureResources"]["get"].summary`)
- Note: "This API is part of a Preview release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use." (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/azureResources"]["get"].description`)
- Permissions: "The caller must have *viewer* or higher workspace role." (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/azureResources"]["get"].description`)
- Required Delegated Scopes: "Workspace.Read.All or Workspace.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/azureResources"]["get"].description`)
- 429 Too Many Requests: "The service rate limit was exceeded. The server returns a `Retry-After` header indicating, in seconds, how long the client must wait before sending additional requests." (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/azureResources"]["get"].responses["429"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/workspaces/get-inbound-azure-resource-rules

- Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
- Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/azureResources`
- Response: 200 OK returns `WorkspaceInboundAzureResourceRules`, an object with a `rules` array; each rule has a `displayName` and a `resourceId` (the full Azure Resource Manager ID of the allowed resource instance).
- Example response: a `rules` array whose entries each carry the always-present strings `displayName` and `resourceId`, each rule's resource identified by its full ARM resource ID.
