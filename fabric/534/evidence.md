---
plane: Fabric
spotultra_id: "534"
operation_id: Items_ListOperationsAgents
capability: agents/operations-agent/list
method: GET
path: /v1/workspaces/{workspaceId}/operationsAgents
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 534 — Items_ListOperationsAgents

## Spec source

`tools/sources/authoring/agents/actions/operations-agent.json` — the operation located by `"x-spotultra-spotultra-id": "534"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/agents/actions/operations-agent.json` (spec record)

Summary: "Returns a list of OperationsAgents from the specified workspace." (`paths["/v1/workspaces/{workspaceId}/operationsAgents"]["get"].summary`)
Note: OperationsAgent item is currently in Preview. (`paths["/v1/workspaces/{workspaceId}/operationsAgents"]["get"].description`)
This API supports pagination. (`paths["/v1/workspaces/{workspaceId}/operationsAgents"]["get"].description`)
Permissions: "The caller must have a *viewer* workspace role." (`paths["/v1/workspaces/{workspaceId}/operationsAgents"]["get"].description`)
Required Delegated Scopes: Workspace.Read.All or Workspace.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/operationsAgents"]["get"].description`)
Parameter `recursive` (boolean, query): "Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true." (`paths["/v1/workspaces/{workspaceId}/operationsAgents"]["get"].parameters[1].description`)
Parameter `rootFolderId` (uuid, query): "This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder." (`paths["/v1/workspaces/{workspaceId}/operationsAgents"]["get"].parameters[2].description`)
Parameter `continuationToken` (string, query): "A token for retrieving the next page of results." (`paths["/v1/workspaces/{workspaceId}/operationsAgents"]["get"].parameters[3].description`)
429 response: "The service rate limit was exceeded. The server returns a `Retry-After` header indicating, in seconds, how long the client must wait before sending additional requests." (`paths["/v1/workspaces/{workspaceId}/operationsAgents"]["get"].responses["429"].description`)
Default error response common code: "InvalidItemType - Invalid item type." (`paths["/v1/workspaces/{workspaceId}/operationsAgents"]["get"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/operationsagent/items/list-operations-agents

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — No.
URI: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/operationsAgents`, with optional query parameters `recursive`, `rootFolderId`, `continuationToken`.
Response 200 returns an `OperationsAgents` object containing `value` (array of `OperationsAgent`), plus `continuationToken` and `continuationUri` for paging when more records remain.
The `OperationsAgent` object (per the docs, richer than the local spec, which only defines the wrapper list schema) includes: `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `defaultIdentity` (a Principal — EntireTenant, Group, ServicePrincipal, ServicePrincipalProfile, or User), `properties.state` (an `AgentState` value: `Active` or `Inactive`), `sensitivityLabel.id`, and `tags` (list of applied `ItemTag`).
Sample response confirms the members `id` (uuid string), `displayName` and `description` (strings), `type` (always-present string, `OperationsAgent` for this item), `workspaceId` (uuid string), `properties.state` (string, `Active` or `Inactive`) and `sensitivityLabel.id` (uuid string) on returned list items.

### https://learn.microsoft.com/en-us/rest/api/fabric/operationsagent/items

Confirms this operation belongs to the OperationsAgent item-type operation group, alongside sibling operations: Create Operations Agent, Delete Operations Agent, Get Operations Agent, Get Operations Agent Definition, List Operations Agents (this operation), Update Operations Agent, Update Operations Agent Definition — matching the six given siblings (ids 535–540) one-for-one.

## Notes

- The spec defines only the `operationsAgent.OperationsAgents` wrapper schema (`value` array) without describing the `OperationsAgent` item fields. The Microsoft Learn page documents the full `OperationsAgent` object shape (`defaultIdentity`, `description`, `displayName`, `folderId`, `id`, `properties.state`, `sensitivityLabel`, `tags`, `type`, `workspaceId`) and the `AgentState` enum (`Active`, `Inactive`); it is cited above.
- This operation is a GET that only lists existing OperationsAgent items in a workspace; it performs no state change.

## Upstream change

The spec copy was brought to `operationsAgent/swagger.json` paths["/workspaces/{workspaceId}/operationsAgents"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+logicalId]`
