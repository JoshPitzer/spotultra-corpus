---
plane: Fabric
spotultra_id: "185"
operation_id: Items_DeleteDataAgent
capability: agents/data-agent/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 185 — Items_DeleteDataAgent

## Spec source

`tools/sources/authoring/agents/actions/data-agent.json` — the operation located by `"x-spotultra-spotultra-id": "185"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/agents/actions/data-agent.json` (spec record)

Deletes the specified DataAgent. (`paths["/v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}"]["delete"].summary`)
Permissions: the caller must have *write* permissions for the DataAgent. (`paths["/v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}"]["delete"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}"]["delete"].description`)
`hardDelete`: "Specifies whether to perform a hard delete. When set to `true`, the item is permanently deleted and cannot be recovered. When set to `false` or not specified, the item is soft-deleted if the item type supports it." (`paths["/v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}"]["delete"].parameters[2].description`)
Error codes: `ItemNotFound`, `InsufficientWorkspaceRole`, `FeatureNotAvailable` ("This could be due to the soft deletion feature not being available" (`paths["/v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}"]["delete"].responses.default.description`)), `UnsupportedItemType` ("soft deletion feature not supported by the requested item type" (`paths["/v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}"]["delete"].responses.default.description`)), `TenantSwitchDisabled` ("soft deletion feature being disabled by the tenant admin" (`paths["/v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}"]["delete"].responses.default.description`)), `InvalidTargetItemStateForSoftDeletion`, `InvalidParentItemStateForSoftDeletion`.

### https://learn.microsoft.com/en-us/rest/api/fabric/dataagent/items/delete-data-agent

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `DELETE https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}`, with optional query parameter `hardDelete`.
Responses: 200 OK on success (no body); 429 rate limit.
Examples show both a default `DELETE /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}` and a delete that sets the optional boolean `hardDelete` query parameter to true, each returning 200.

This documentation page's service segment (`dataagent`) and terminology (DataAgent, soft/hard deletion) match this operation's own item type.
