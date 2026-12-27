---
plane: Fabric
spotultra_id: "539"
operation_id: Items_GetOperationsAgentDefinition
capability: agents/operations-agent/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 539 — Items_GetOperationsAgentDefinition

## Spec source

`tools/sources/authoring/agents/actions/operations-agent.json` — the operation located by `"x-spotultra-spotultra-id": "539"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/agents/actions/operations-agent.json` (spec record)

"Returns the specified OperationsAgent public definition." (`paths["/v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}/getDefinition"]["post"].summary`)
"OperationsAgent item is currently in Preview (learn more)." (`paths["/v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}/getDefinition"]["post"].description`)
"This API supports long running operations (LRO)." (`paths["/v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}/getDefinition"]["post"].description`)
"When you get a OperationsAgent's public definition, the sensitivity label is not a part of the definition." (`paths["/v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}/getDefinition"]["post"].description`)
Permissions: "The caller must have *read and write* permissions for the OperationsAgent." (`paths["/v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}/getDefinition"]["post"].description`)
Required Delegated Scopes: "Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}/getDefinition"]["post"].description`)
URI parameters: `operationsAgentId` (path, required, uuid) — "The OperationsAgent ID." (`paths["/v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}/getDefinition"]["post"].parameters[1].description`); `workspaceId` (path, required, uuid) — "The workspace ID." (`paths["/v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}/getDefinition"]["post"].parameters[0].description`); `format` (query, optional, `OperationsAgentDefinitionFormat`) — "The format of the OperationsAgent public definition. Additional `format` types may be added over time." (`paths["/v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}/getDefinition"]["post"].parameters[2].description`)
Responses: `200 OK` returns `OperationsAgentDefinitionResponse` — "Request completed successfully." (`paths["/v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}/getDefinition"]["post"].responses["200"].description`); `202 Accepted` — "Request accepted. Retrieving the definition is in progress." (`paths["/v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}/getDefinition"]["post"].responses["202"].description`) with `Location`, `x-ms-operation-id`, and `Retry-After` headers; `429 Too Many Requests` — rate limit exceeded, with `Retry-After` header; other status codes carry `ErrorResponse`, including the common error code "OperationNotSupportedForItem - Operation not supported for requested item." (`paths["/v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}/getDefinition"]["post"].responses.default.description`)
Definitions confirm the response shape: `OperationsAgentDefinitionResponse` contains a `definition` field of type `OperationsAgentPublicDefinition`; `OperationsAgentPublicDefinition` has `format` and a `parts` array of `OperationsAgentPublicDefinitionPart`; each part has `path`, `payload`, and `payloadType`; `OperationsAgentDefinitionFormat` enumerates `OperationsAgentV1` — "The V1 JSON format for the OperationsAgent public definition, specifically designed to support CI/CD scenarios in Fabric." (`definitions["operationsAgent.OperationsAgentPublicDefinition"].properties.format["x-ms-enum"].values[0].description`); `PayloadType` enumerates `InlineBase64` — "Inline Base 64." (`definitions["common.PayloadType"]["x-ms-enum"].values[0].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/operationsagent/items/get-operations-agent-definition

The page title presents it as the Items group's Get Operations Agent Definition REST API page for OperationsAgent; service listed as OperationsAgent, API version v1 — confirms this documentation page is for the OperationsAgent item type, matching this operation (not a same-named sibling from a different item type).
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — No.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}/getDefinition`, with optional `?format=OperationsAgentV1`.
Example response body (200): an object whose always-present `definition.parts` array holds definition-part objects, each with the string members `path`, `payload` (base64), and `payloadType` (whose only defined value is `InlineBase64`); the documented parts are `OperationsAgentV1.json` and `.platform`.

This page's content matches the local spec's summary, description, permissions, scopes, identities, parameters, and responses; it adds the full response/definition schema (`OperationsAgentDefinitionResponse`, `OperationsAgentPublicDefinition`, `OperationsAgentPublicDefinitionPart`, `PayloadType`) and a worked request/response example that the local spec only references via a `$ref`, so those extra details are cited from this page.

### https://learn.microsoft.com/en-us/rest/api/fabric/operationsagent/items

The page title marks it as the Items REST API page for OperationsAgent; service listed as OperationsAgent — confirms the sibling operation list for this same item type.
The table lists seven operations: Create Operations Agent (adds an OperationsAgent to a given workspace), Delete Operations Agent (removes a given OperationsAgent), Get Operations Agent (returns a given OperationsAgent's properties), Get Operations Agent Definition (returns a given OperationsAgent's public definition), List Operations Agents (lists the OperationsAgents in a given workspace), Update Operations Agent (changes a given OperationsAgent's properties) and Update Operations Agent Definition (overrides a given OperationsAgent's definition).
This confirms the full set of siblings within the OperationsAgent resource (list, get, create, update, delete, get-definition, update-definition) and that no other operation is missing from the given sibling list.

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

## Service behaviour

On 2026-12-23 (UTC), in a development tenant, a create (fabric/535) whose part was named `OperationsAgentV1.json` was refused with 400 `InvalidInput` for missing content. Creates with `Configurations.json` succeeded.
