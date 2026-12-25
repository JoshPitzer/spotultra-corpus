---
plane: Fabric
spotultra_id: "540"
operation_id: Items_UpdateOperationsAgentDefinition
capability: agents/operations-agent/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 540 — Items_UpdateOperationsAgentDefinition

## Spec source

`tools/sources/authoring/agents/actions/operations-agent.json` — the operation located by `"x-spotultra-spotultra-id": "540"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/agents/actions/operations-agent.json` (spec record)

Summary: "Overrides the definition for the specified OperationsAgent." (`paths["/v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}/updateDefinition"]["post"].summary`)
Note: OperationsAgent item is currently in Preview. (`paths["/v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}/updateDefinition"]["post"].description`)
This API supports long running operations (LRO). (`paths["/v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}/updateDefinition"]["post"].description`)
"Updating the OperationsAgent's definition, does not affect its sensitivity label." (`paths["/v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}/updateDefinition"]["post"].description`)
Permissions: "The caller must have *read and write* permissions for the OperationsAgent." (`paths["/v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}/updateDefinition"]["post"].description`)
Required Delegated Scopes: `Item.ReadWrite.All`. (`paths["/v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}/updateDefinition"]["post"].description`)
URI parameters: `operationsAgentId` (path, required, uuid) — "The OperationsAgent ID." (`paths["/v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}/updateDefinition"]["post"].parameters[1].description`); `workspaceId` (path, required, uuid) — "The workspace ID." (`paths["/v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}/updateDefinition"]["post"].parameters[0].description`); `updateMetadata` (query, optional, boolean) — "When set to true and the .platform file is provided as part of the definition, the item's metadata is updated using the metadata in the .platform file." (`paths["/v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}/updateDefinition"]["post"].parameters[2].description`)
Request body: `definition` (required, `OperationsAgentPublicDefinition`) — "OperationsAgent public definition object." (`definitions["operationsAgent.OperationsAgentPublicDefinition"].description`)
Responses: 200 OK — "Request completed successfully." (`paths["/v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}/updateDefinition"]["post"].responses["200"].description`); 202 Accepted — "Request accepted. Update definition is in progress." (`paths["/v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}/updateDefinition"]["post"].responses["202"].description`) with `Location`, `x-ms-operation-id`, and `Retry-After` headers; 429 Too Many Requests — service rate limit exceeded, with `Retry-After` header; Other status codes — common error codes `OperationNotSupportedForItem` and `CorruptedPayload`.
This is the linked "structure of the OperationsAgent definition" (`definitions["operationsAgent.OperationsAgentPublicDefinition"].description`) article referenced from the operation's request-body description. It documents richer content than the local spec JSON (which only inlines the envelope: `format` + `parts`): the spec does not expand the JSON payload carried inside a `parts` entry, but the documentation does.

### https://learn.microsoft.com/en-us/rest/api/fabric/operationsagent/items/update-operations-agent-definition

Service is listed as "OperationsAgent", API Version "v1" — confirms this page documents the same item type as the operation (agents/operations-agent), not a reused generic operationId from a different item type.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — No.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}/updateDefinition`, with optional query parameter `updateMetadata`.
`OperationsAgentPublicDefinition` object has properties `format` (enum, currently only `OperationsAgentV1`) and `parts` (array of definition parts, each with `path`, `payload`, `payloadType`; `payloadType` currently only supports `InlineBase64`).

### https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/operations-agent-definition

The single definition part is `Configurations.json`, type `OperationsAgentDefinition` (JSON), required.
`OperationsAgentDefinition` root shape: `configuration` (required, `OperationsAgentConfiguration`) — instructions, data sources, and actions; `playbook` (required, object, reserved for future expansion, provide `{}` if not authored); `shouldRun` (required, boolean) — whether the agent should currently run or stay stopped.
`OperationsAgentConfiguration` contents: `instructions` (required, string) — explicit instructions/procedures the agent should follow; `dataSources` (required, dictionary of `DataSource` objects or variable-reference strings); `actions` (required, dictionary of `Action` objects); `messageDestination` (optional, polymorphic `MessageDestination`) — where the agent sends notifications; `identity` (optional, `AgentIdentity`) — for GA, only `sponsor` is supported.
`DataSource` supported `type` values: `KustoDatabase`, `Ontology`. A `dataSources` entry may instead be a variable-reference string in the form `$(/<WorkspaceName>/<LibraryName>/<VariableName>)` pointing into a Fabric variable library.
`Action` is polymorphic via `kind`: `PowerAutomateAction` (no extra required fields) or `FabricJobAction` (requires a `connection` object of type `FabricItemConnection` specifying `jobArtifactId`, `jobWorkspaceId`, `itemType`, `jobType`, and optional `subItemId`).
`MessageDestination` is polymorphic via `kind`: `Recipient` (a UPN string) or `TeamsChannel` (`teamId` and `channelId`). Page note: as of June 2026 the `Configuration.goals` property was deprecated (folded into `instructions`) and `Configuration.recipient` was deprecated and replaced by `messageDestination` — both are breaking changes for legacy definition payloads.

## Notes

- This operation replaces the OperationsAgent's stored definition, a tenant state change.
- The spec's `OperationsAgentPublicDefinition` schema only inlines the envelope (`format`, `parts`); the full nested `Configurations.json` payload shape (configuration/playbook/shouldRun, data sources, actions, message destinations, identity) is documented in a separate linked article, cited above.

## Service behaviour

On 2026-12-23 and 2026-12-24 (UTC), in a development tenant, updates without an identity, or with an empty one, kept the stored sponsor, and an update without a configuration kept everything. Data sources and actions sent empty were removed. An update without the actions member was refused. On creates (fabric/535), a message destination for a person and for a Teams channel was accepted and was absent when the agent was read back; no real recipient or channel was used. A create with two data sources was refused with 400 `InvalidInput`: only one is supported.
