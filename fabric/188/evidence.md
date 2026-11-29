---
plane: Fabric
spotultra_id: "188"
operation_id: Items_GetDataAgentDefinition
capability: agents/data-agent/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 188 — Items_GetDataAgentDefinition

## Spec source

`tools/sources/authoring/agents/actions/data-agent.json` — the operation located by `"x-spotultra-spotultra-id": "188"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/agents/actions/data-agent.json` (spec record)

"When you get a DataAgent's public definition, the sensitivity label is not a part of the definition." (`paths["/v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/getDefinition"]["post"].description`)
Permissions: the caller must have *read and write* permissions for the DataAgent. (`paths["/v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/getDefinition"]["post"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/getDefinition"]["post"].description`)
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/getDefinition`, with optional query parameter `format` — "The format of the data agent public definition." (`paths["/v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/getDefinition"]["post"].parameters[2].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/dataagent/items/get-data-agent-definition

Returns the specified DataAgent public definition. This API supports long running operations (LRO).
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Response (`DataAgentDefinitionResponse`, 200 OK): `definition` (a `DataAgentPublicDefinition`, containing `format` and a `parts` array of `path`/`payload`/`payloadType` objects, each part base64-encoded, e.g. `DataAgentV1.json` and `.platform`). A 202 Accepted response indicates retrieval is still in progress and returns `Location`, `x-ms-operation-id`, and `Retry-After` headers.
Error codes: 429 rate limit; default error `OperationNotSupportedForItem - Operation not supported for requested item.`

This documentation page's service segment (`dataagent`) and terminology (DataAgent, public definition) match this operation's own item type.

## Effect — non-mutating POST

This operation is a definition retrieval: it returns the definition the item already holds, and
no request member it accepts changes stored state. Its POST verb, and any long-running-operation
lifecycle it uses to deliver that answer, do not make it a write.

The captured source therefore declares `x-spotultra-effect: "read"` on this operation and the
contract carries top-level `effect: "read"`, exactly as the two inherited controls fabric/14 and
fabric/464 already do. The classification is declared per operation from that operation's own
evidence; it is never inferred from the HTTP method, and no other POST is reclassified by it.

Nothing else about this operation changes. The method, path, host, execution identity, request
members, response variants, lifecycle and pagination are all exactly as they were.
