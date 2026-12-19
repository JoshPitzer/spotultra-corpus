---
plane: Fabric
spotultra_id: "538"
operation_id: Items_UpdateOperationsAgent
capability: agents/operations-agent/update
method: PATCH
path: /v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 538 — Items_UpdateOperationsAgent

## Spec source

`tools/sources/authoring/agents/actions/operations-agent.json` — the operation located by `"x-spotultra-spotultra-id": "538"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/agents/actions/operations-agent.json` (spec record)

"Updates the properties of the specified OperationsAgent." (`paths["/v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}"]["patch"].summary`)
Note: "OperationsAgent item is currently in Preview (learn more)." (`paths["/v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}"]["patch"].description`)
Permissions: "The caller must have *read and write* permissions for the OperationsAgent." (`paths["/v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}"]["patch"].description`)
Required Delegated Scopes: "Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}"]["patch"].description`)
URI Parameters: `operationsAgentId` (path, required, string uuid) — "The OperationsAgent ID." (`paths["/v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}"]["patch"].parameters[1].description`); `workspaceId` (path, required, string uuid) — "The workspace ID." (`paths["/v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}"]["patch"].parameters[0].description`)
Request Body: `displayName` (string) — "The OperationsAgent display name. The display name must follow naming rules according to item type." (`definitions["operationsAgent.CreateOperationsAgentRequest"].properties.displayName.description`); `description` (string) — "The OperationsAgent description. Maximum length is 256 characters." (`definitions["operationsAgent.CreateOperationsAgentRequest"].properties.description.description`)
Responses: 200 OK returns an `OperationsAgent` object, description "Request completed successfully." (`paths["/v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}"]["patch"].responses["200"].description`); 429 Too Many Requests returns `ErrorResponse` with a `Retry-After` header — "The service rate limit was exceeded. The server returns a `Retry-After` header indicating, in seconds, how long the client must wait before sending additional requests." (`paths["/v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}"]["patch"].responses["429"].description`); Other Status Codes return `ErrorResponse` — "Common error codes: ItemNotFound - The requested item was not found. InvalidRequest - Invalid update request." (`paths["/v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}"]["patch"].responses.default.description`)
`OperationsAgentProperties` definition: `state` (AgentState) — "The current state of the OperationsAgent. Additional AgentState values may be added over time." (`definitions["operationsAgent.OperationsAgentProperties"].properties.state.description`) `AgentState` enum: `Active` — "The OperationsAgent is active and running." (`definitions["operationsAgent.OperationsAgentProperties"].properties.state["x-ms-enum"].values[0].description`); `Inactive` — "The OperationsAgent is inactive and not running." (`definitions["operationsAgent.OperationsAgentProperties"].properties.state["x-ms-enum"].values[1].description`)
`UpdateOperationsAgentRequest` definition (request body object): `description` — "The OperationsAgent description. Maximum length is 256 characters." (`definitions["operationsAgent.CreateOperationsAgentRequest"].properties.description.description`); `displayName` — "The OperationsAgent display name. The display name must follow naming rules according to item type." (`definitions["operationsAgent.CreateOperationsAgentRequest"].properties.displayName.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/operationsagent/items/update-operations-agent

Title: the Update Operations Agent page of the Items group in the OperationsAgent REST API. Service: OperationsAgent. API Version: v1.
Microsoft Entra supported identities table: User — Yes; Service principal and Managed identities — No.
Interface: `PATCH https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}`
Sample request body: an object that sets new `displayName` and `description` strings. Sample response (200) echoes the updated `displayName` and `description` alongside `type` ("OperationsAgent"), `workspaceId`, and `id`.
`OperationsAgent` object definition (fields): `defaultIdentity` (Principal — `EntireTenantPrincipal`, `GroupPrincipal`, `ServicePrincipalPrincipal`, `ServicePrincipalProfilePrincipal` or `UserPrincipal`), the identity the item uses by default; `description`, the item's description; `displayName`, its display name; `folderId`, the ID of its folder; `id`, the item's ID; `properties` (OperationsAgentProperties), the OperationsAgent-specific properties; `sensitivityLabel`, the sensitivity label on the item; `tags` (ItemTag[]), the tags applied to it; `type` (ItemType), the item's type; `workspaceId`, the ID of its workspace.

### https://learn.microsoft.com/en-us/rest/api/fabric/operationsagent/items

Title: the Items group of the OperationsAgent REST API. Operation group listing for the OperationsAgent service, confirming this is one of seven sibling operations on the same item type: Create Operations Agent, Delete Operations Agent, Get Operations Agent, Get Operations Agent Definition, List Operations Agents, Update Operations Agent, Update Operations Agent Definition. This confirms Items_UpdateOperationsAgent belongs to the `operationsagent` service segment (not a same-named operation on a different item type), and enumerates the full sibling set used in disambiguation.md.

## Notes

The spec's summary, description (permissions, required scopes, supported identities), parameters, request schema, and responses match the Microsoft Learn documentation.

The documentation additionally supplies the full `OperationsAgent` response object's field list, the `OperationsAgentProperties`/`AgentState` enum detail, and a worked sample request/response pair, which the spec gives only as `$ref` pointers to `common.Item` and `operationsAgent.OperationsAgentProperties`. Those definitions match the documentation's field list.

This operation is a PATCH that changes a tenant-stored item's `displayName` and/or `description`.

## Service behaviour

The upstream spec marks every request member optional and states no rule that a request must send
one. This operation itself was not sent an empty body. On 2026-12-17 (UTC), in a development
tenant, the AppBackend, DataBuildToolJob and EventSchemaSet updates (Fabric 151, 194 and 275),
which take the same optional `displayName` and `description`, were each sent with an empty body,
and each answered 400 with error code `InvalidInput` and the detail `InvalidParameter`:
`UpdateArtifactRequest should have at least one valid field to update`. That detail names Fabric's
shared item update request rather than one item type, so the spec copy gives `operationsAgent.UpdateOperationsAgentRequest`
`minProperties: 1` too, and the contract's body root carries `min_properties: 1`: a request must
send at least one of `displayName` and `description`.

## Upstream change

The spec copy was brought to `operationsAgent/swagger.json` paths["/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}"].patch in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
