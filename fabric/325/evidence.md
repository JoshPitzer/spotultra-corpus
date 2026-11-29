---
plane: Fabric
spotultra_id: "325"
operation_id: Items_GetGraphModelDefinition
capability: graph/graph-model/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/graphModels/{graphModelId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 325 — Items_GetGraphModelDefinition

## Spec source

`tools/sources/authoring/graph/actions/graph-model.json` — the operation located by `"x-spotultra-spotultra-id": "325"` on the fabric plane.

## Documentation sources

### `tools/sources/authoring/graph/actions/graph-model.json` (spec record)

Returns the specified GraphModel public definition. (`paths["/v1/workspaces/{workspaceId}/graphModels/{graphModelId}/getDefinition"]["post"].summary`)
GraphModel item is currently in Preview. (`paths["/v1/workspaces/{workspaceId}/graphModels/{graphModelId}/getDefinition"]["post"].description`)
This API supports long running operations (LRO). (`paths["/v1/workspaces/{workspaceId}/graphModels/{graphModelId}/getDefinition"]["post"].description`)
"When you get a GraphModel's public definition, the sensitivity label is not a part of the definition." (`paths["/v1/workspaces/{workspaceId}/graphModels/{graphModelId}/getDefinition"]["post"].description`)
Permissions: The caller must have *read and write* permissions for the GraphModel. (`paths["/v1/workspaces/{workspaceId}/graphModels/{graphModelId}/getDefinition"]["post"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/graphModels/{graphModelId}/getDefinition"]["post"].description`)
URI parameter `format`: "The format of the GraphModel public definition." (`paths["/v1/workspaces/{workspaceId}/graphModels/{graphModelId}/getDefinition"]["post"].parameters[2].description`)
Responses: 200 OK returns a `GraphModelDefinitionResponse` with a `definition` object containing `format` and `parts` (a list of definition parts, each with `path`, `payload`, and `payloadType`). 202 Accepted — "Request accepted. Retrieving the definition is in progress," (`paths["/v1/workspaces/{workspaceId}/graphModels/{graphModelId}/getDefinition"]["post"].responses["202"].description`) with `Location`, `x-ms-operation-id`, and `Retry-After` headers.

### https://learn.microsoft.com/en-us/rest/api/fabric/graphmodel/items/get-graph-model-definition

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/graphModels/{graphModelId}/getDefinition`, optionally with a `format` query parameter.
The 200 response carries `definition.parts`, an array whose entries hold the string members `path`, `payload` and `payloadType` (for which the contract lists `InlineBase64` but leaves the value set open), plus an optional `definition.format` string.
429 Too Many Requests — rate limit exceeded, with `Retry-After` header.
Common error code: OperationNotSupportedForItem - Operation not supported for requested item.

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
