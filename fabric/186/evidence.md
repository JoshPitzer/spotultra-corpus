---
plane: Fabric
spotultra_id: "186"
operation_id: Items_GetDataAgent
capability: agents/data-agent/get
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 186 — Items_GetDataAgent

## Spec source

`tools/sources/authoring/agents/actions/data-agent.json` — the operation located by `"x-spotultra-spotultra-id": "186"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/agents/actions/data-agent.json` (spec record)

Returns properties of the specified DataAgent. (`paths["/v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}"]["get"].summary`)
Permissions: the caller must have *read* permissions for the DataAgent. (`paths["/v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}"]["get"].description`)
Required Delegated Scopes: Item.Read.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/dataagent/items/get-data-agent

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}`.
Response (`DataAgent` object, 200 OK): `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, `sensitivityLabel`, and `properties` (`DataAgentProperties`, containing `publishedDescription` — present only once the DataAgent has been published).
Error codes: 429 rate limit; default error `ItemNotFound - The requested item was not found.`

This documentation page's service segment (`dataagent`) and terminology (DataAgent) match this operation's own item type.

## Upstream change

The spec copy was brought to `dataAgent/swagger.json` paths["/workspaces/{workspaceId}/dataAgents/{dataAgentId}"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
- `response.variants[200].members[+defaultIdentity.groupDetails.groupType]`
- `response.variants[200].members[+defaultIdentity.servicePrincipalDetails.aadAppId]`
- `response.variants[200].members[+defaultIdentity.servicePrincipalProfileDetails.parentPrincipal]`
- `response.variants[200].members[+defaultIdentity.userDetails.userPrincipalName]`
- `response.variants[200].discriminators`
