---
plane: Fabric
spotultra_id: "319"
operation_id: Items_ListGraphModels
capability: graph/graph-model/list
method: GET
path: /v1/workspaces/{workspaceId}/graphModels
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 319 — Items_ListGraphModels

## Spec source

`tools/sources/authoring/graph/actions/graph-model.json` — the operation located by `"x-spotultra-spotultra-id": "319"` on the fabric plane.

## Documentation sources

### `tools/sources/authoring/graph/actions/graph-model.json` (spec record)

Returns a list of GraphModels from the specified workspace. (`paths["/v1/workspaces/{workspaceId}/graphModels"]["get"].summary`)
GraphModel item is currently in Preview. (`paths["/v1/workspaces/{workspaceId}/graphModels"]["get"].description`)
This API supports pagination. (`paths["/v1/workspaces/{workspaceId}/graphModels"]["get"].description`)
Permissions: The caller must have a *viewer* workspace role. (`paths["/v1/workspaces/{workspaceId}/graphModels"]["get"].description`)
Required Delegated Scopes: Workspace.Read.All or Workspace.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/graphModels"]["get"].description`)
URI parameters: `recursive` — "Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true." (`paths["/v1/workspaces/{workspaceId}/graphModels"]["get"].parameters[1].description`); `rootFolderId` — "This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder." (`paths["/v1/workspaces/{workspaceId}/graphModels"]["get"].parameters[2].description`); `continuationToken` — "A token for retrieving the next page of results." (`paths["/v1/workspaces/{workspaceId}/graphModels"]["get"].parameters[3].description`)
429 Too Many Requests: "The service rate limit was exceeded. The server returns a `Retry-After` header indicating, in seconds, how long the client must wait before sending additional requests." (`paths["/v1/workspaces/{workspaceId}/graphModels"]["get"].responses["429"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/graphmodel/items/list-graph-models

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/graphModels`, optionally with `recursive`, `rootFolderId`, and `continuationToken` query parameters.
Response 200 OK returns a `GraphModels` object containing a `value` array of `GraphModel` items, plus `continuationToken` and `continuationUri` for paging.
Common error code: InvalidItemType - Invalid item type.
Sample response shows a `value` array of GraphModel objects, each with `id`, `displayName`, `description`, `type`, `workspaceId`, and `sensitivityLabel`.

## Upstream change

The spec copy was brought to `graphModel/swagger.json` paths["/workspaces/{workspaceId}/graphModels"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+logicalId]`
