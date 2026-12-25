---
plane: Fabric
spotultra_id: "535"
operation_id: Items_CreateOperationsAgent
capability: agents/operations-agent/create
method: POST
path: /v1/workspaces/{workspaceId}/operationsAgents
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 535 — Items_CreateOperationsAgent

## Spec source

`tools/sources/authoring/agents/actions/operations-agent.json` — the operation located by `"x-spotultra-spotultra-id": "535"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/agents/actions/operations-agent.json` (spec record)

Creates an OperationsAgent in the specified workspace. (`paths["/v1/workspaces/{workspaceId}/operationsAgents"]["post"].summary`)
OperationsAgent item is currently in Preview. (`paths["/v1/workspaces/{workspaceId}/operationsAgents"]["post"].description`)
This API supports long running operations (LRO). (`paths["/v1/workspaces/{workspaceId}/operationsAgents"]["post"].description`)
Permissions: The caller must have a contributor workspace role. (`paths["/v1/workspaces/{workspaceId}/operationsAgents"]["post"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/operationsAgents"]["post"].description`)
Limitations: To create an OperationsAgent the workspace must be on a supported Fabric capacity. (`paths["/v1/workspaces/{workspaceId}/operationsAgents"]["post"].description`)
ItemType enumeration confirms `OperationsAgent` as a distinct Fabric item type ("A OperationsAgent."), separate from `DataAgent` ("A DataAgent.") and `AnomalyDetector` ("An Anomaly Detector." (`definitions["common.ItemType"]["x-ms-enum"].values[33].description`)), confirming this operation's item-type terminology is not a reused/misattributed description from a sibling item type.

### https://learn.microsoft.com/en-us/rest/api/fabric/operationsagent/items/create-operations-agent

To create an OperationsAgent with a definition, refer to the OperationsAgent definition article.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — No.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/operationsAgents`.
URI parameter: `workspaceId` (path, required, string uuid) — The workspace ID.
Request body fields: `displayName` (required string — the OperationsAgent display name, must follow naming rules according to item type); `description` (optional string, maximum length 256 characters); `folderId` (optional uuid — if not specified or null, the item is created with the workspace as its folder); `definition` (optional OperationsAgentPublicDefinition); `sensitivityLabelSettings` (optional SensitivityLabelSettings).
Responses: 201 Created returns an OperationsAgent object (`displayName`, `description`, `type`, `workspaceId`, `id`, `sensitivityLabel`, plus `folderId`, `properties`, `tags`, `defaultIdentity` per the OperationsAgent definition table). 202 Accepted means provisioning is in progress, with `Location`, `x-ms-operation-id`, and `Retry-After` headers to track the long-running operation. 429 indicates the service rate limit was exceeded, with a `Retry-After` header. Other status codes return common error codes: InvalidItemType, ItemDisplayNameAlreadyInUse, CorruptedPayload, WorkspaceItemsLimitExceeded.
OperationsAgentProperties contains a `state` field of type AgentState (`Active` — the OperationsAgent is active and running; `Inactive` — the OperationsAgent is inactive and not running).

### https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/operations-agent-definition

Describes the structure of the OperationsAgent item definition that can optionally be supplied on create (the `definition` field in the request body).
Definition part: `Configurations.json` (required) — root OperationsAgentDefinition containing `configuration` (instructions, data sources, actions), `playbook`, and `shouldRun`.
`OperationsAgentConfiguration` contains: `instructions` (required string — explicit instructions/procedures the agent follows), `dataSources` (required dictionary of DataSource objects or variable-reference strings; supported `type` values `KustoDatabase` and `Ontology`), `actions` (required dictionary of Action objects; supported `kind` values `PowerAutomateAction` and `FabricJobAction`), `messageDestination` (optional, polymorphic — `Recipient` by UPN or `TeamsChannel` by team/channel ID), and `identity` (optional; for GA only `sponsor` is supported).
This level of definition detail (data source types, action kinds, message destinations, identity) is documented on Microsoft Learn but not present in the local abridged spec file, which only carries the top-level `definition`/`OperationsAgentPublicDefinition` reference — the live documentation is the source for these richer details, not the local spec.

## Notes

This operation is a write: it creates a new OperationsAgent item, optionally provisioning it as a long-running operation.

## Upstream change

The spec copy was brought to `operationsAgent/swagger.json` paths["/workspaces/{workspaceId}/operationsAgents"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[201].members[+logicalId]`

## Service behaviour

On 2026-12-23 (UTC), in a development tenant, creates with a message destination for a person and for a Teams channel were accepted, and the destination was absent when the agent was read back. No real recipient or channel was used. A create with two data sources was refused with 400 `InvalidInput`: only one is supported.
