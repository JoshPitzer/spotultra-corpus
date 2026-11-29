---
plane: Fabric
spotultra_id: "189"
operation_id: Items_UpdateDataAgentDefinition
capability: agents/data-agent/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 189 — Items_UpdateDataAgentDefinition

## Spec source

`tools/sources/authoring/agents/actions/data-agent.json` — the operation located by `"x-spotultra-spotultra-id": "189"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/agents/actions/data-agent.json` (spec record)

"Updating the DataAgent's definition, does not affect its sensitivity label." (`paths["/v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/updateDefinition"]["post"].description`)
Permissions: the caller must have *read and write* permissions for the DataAgent. (`paths["/v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/updateDefinition"]["post"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/updateDefinition"]["post"].description`)
`updateMetadata`: "When set to true and the .platform file is provided as part of the definition, the item's metadata is updated using the metadata in the .platform file." (`paths["/v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/updateDefinition"]["post"].parameters[2].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/dataagent/items/update-data-agent-definition

Overrides the definition for the specified DataAgent. This API supports long running operations (LRO).
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/updateDefinition`, with optional query parameter `updateMetadata`.
Request body (`UpdateDataAgentDefinitionRequest`): `definition` (required, `DataAgentPublicDefinition`) — the new public definition, containing `format` and a `parts` array of base64-encoded `path`/`payload`/`payloadType` entries.
Responses: 200 OK (no body) on immediate completion; 202 Accepted, with `Location`, `x-ms-operation-id`, and `Retry-After` headers, when the update is still in progress.
Error codes: 429 rate limit; default errors `OperationNotSupportedForItem - Operation not supported for requested item.` and `CorruptedPayload - The provided payload is corrupted.`

This documentation page's service segment (`dataagent`) and terminology (DataAgent, public definition) match this operation's own item type.
