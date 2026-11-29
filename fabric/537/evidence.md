---
plane: Fabric
spotultra_id: "537"
operation_id: Items_GetOperationsAgent
capability: agents/operations-agent/get
method: GET
path: /v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 537 — Items_GetOperationsAgent

## Spec source

`tools/sources/authoring/agents/actions/operations-agent.json` — the operation located by `"x-spotultra-spotultra-id": "537"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/agents/actions/operations-agent.json` (spec record)

"Returns properties of the specified OperationsAgent." (`paths["/v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}"]["get"].summary`)
Note: "OperationsAgent item is currently in Preview (learn more)." (`paths["/v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}"]["get"].description`)
Permissions: "The caller must have *read* permissions for the OperationsAgent." (`paths["/v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}"]["get"].description`)
Required Delegated Scopes: "Item.Read.All or Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}"]["get"].description`)
URI Parameters: `operationsAgentId` (path, required, string uuid) — "The OperationsAgent ID." (`paths["/v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}"]["get"].parameters[1].description`); `workspaceId` (path, required, string uuid) — "The workspace ID." (`paths["/v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}"]["get"].parameters[0].description`)
Responses: 200 OK returns an `OperationsAgent` object, description "Request completed successfully." (`paths["/v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}"]["get"].responses["200"].description`); 429 Too Many Requests returns `ErrorResponse` with a `Retry-After` header — "The service rate limit was exceeded. The server returns a `Retry-After` header indicating, in seconds, how long the client must wait before sending additional requests." (`paths["/v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}"]["get"].responses["429"].description`); Other Status Codes return `ErrorResponse` — "Common error codes: ItemNotFound - The requested item was not found." (`paths["/v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}"]["get"].responses.default.description`)
`OperationsAgentProperties` definition: `state` (AgentState) — "The current state of the OperationsAgent. Additional AgentState values may be added over time." (`definitions["operationsAgent.OperationsAgentProperties"].properties.state.description`) `AgentState` enum: `Active` — "The OperationsAgent is active and running." (`definitions["operationsAgent.OperationsAgentProperties"].properties.state["x-ms-enum"].values[0].description`); `Inactive` — "The OperationsAgent is inactive and not running." (`definitions["operationsAgent.OperationsAgentProperties"].properties.state["x-ms-enum"].values[1].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/operationsagent/items/get-operations-agent

Title: the Get Operations Agent page of the Items REST API group for the OperationsAgent service. API Version: v1.
Microsoft Entra supported identities table: User — Yes; Service principal and Managed identities — No.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}`
The sample 200 response body includes the members `id` (uuid string), `displayName` and `description` (strings), `type` (always-present string, `OperationsAgent` for this item), `workspaceId` (uuid string), `properties.state` (string, `Active` or `Inactive`), and `sensitivityLabel.id` (uuid string).
`OperationsAgent` object definition (fields): `defaultIdentity` (Principal — `EntireTenantPrincipal`, `GroupPrincipal`, `ServicePrincipalPrincipal`, `ServicePrincipalProfilePrincipal` or `UserPrincipal`), the identity the item uses by default; `description`, the item's description; `displayName`, its display name; `folderId`, the ID of its folder; `id`, its item ID; `properties` (`OperationsAgentProperties`), the OperationsAgent-specific properties; `sensitivityLabel`, the sensitivity label on the item; `tags` (`ItemTag[]`), the tags applied to it; `type` (`ItemType`), its item type; `workspaceId`, the ID of the workspace holding it.

### https://learn.microsoft.com/en-us/rest/api/fabric/operationsagent/items

Title: the Items REST API group page for the OperationsAgent service. Operation group listing for the OperationsAgent service, confirming this is one of seven sibling operations on the same item type: Create Operations Agent, Delete Operations Agent, Get Operations Agent, Get Operations Agent Definition, List Operations Agents, Update Operations Agent, Update Operations Agent Definition. This confirms Items_GetOperationsAgent belongs to the `operationsagent` service segment (not a same-named operation on a different item type), and enumerates the full sibling set used in disambiguation.md.

## Notes

The spec's parameters, responses, permissions text, and required scopes match the Microsoft Learn documentation. The documentation additionally supplies the response schema field list, the `AgentState` enum values, and a sample response body, which the spec gives only as a `$ref`; they are included above as documentation-sourced detail.

This operation is a plain GET that only retrieves existing item properties and changes no tenant state.

## Upstream change

The spec copy was brought to `operationsAgent/swagger.json` paths["/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
