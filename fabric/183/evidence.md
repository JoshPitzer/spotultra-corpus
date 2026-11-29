---
plane: Fabric
spotultra_id: "183"
operation_id: Items_ListDataAgents
capability: agents/data-agent/list
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 183 — Items_ListDataAgents

## Spec source

`tools/sources/authoring/agents/actions/data-agent.json` — the operation located by `"x-spotultra-spotultra-id": "183"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/agents/actions/data-agent.json` (spec record)

Permissions: the caller must have a *viewer* workspace role. (`paths["/v1/workspaces/{workspaceId}/dataAgents"]["get"].description`)
Required Delegated Scopes: Workspace.Read.All or Workspace.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/dataAgents"]["get"].description`)
`recursive`: "Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true." (`paths["/v1/workspaces/{workspaceId}/dataAgents"]["get"].parameters[2].description`)
`rootFolderId`: "This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder." (`paths["/v1/workspaces/{workspaceId}/dataAgents"]["get"].parameters[3].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/dataagent/items/list-data-agents

Returns a list of DataAgents from the specified workspace. This API supports pagination.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/dataAgents`, with optional query parameters `continuationToken`, `recursive`, `rootFolderId`.
Response `DataAgents` object contains `value` (array of `DataAgent`), plus `continuationToken` and `continuationUri` for paging.
Each `DataAgent` in the list carries `id`, `displayName`, `description`, `type`, `workspaceId`, `properties` (with `publishedDescription`), `sensitivityLabel`, `tags`, `folderId`, and `defaultIdentity`.
Error codes: 429 rate limit (with `Retry-After` header); default error `InvalidItemType - Invalid item type.`

This documentation page's service segment (`dataagent`) and terminology (DataAgent, workspace role) match this operation's own item type.

## Upstream change

The spec copy was brought to `dataAgent/swagger.json` paths["/workspaces/{workspaceId}/dataAgents"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+logicalId]`
- `response.variants[200].members[value].items.members[+defaultIdentity.groupDetails.groupType]`
- `response.variants[200].members[value].items.members[+defaultIdentity.servicePrincipalDetails.aadAppId]`
- `response.variants[200].members[value].items.members[+defaultIdentity.servicePrincipalProfileDetails.parentPrincipal]`
- `response.variants[200].members[value].items.members[+defaultIdentity.userDetails.userPrincipalName]`
- `response.variants[200].discriminators`
