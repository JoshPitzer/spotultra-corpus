---
plane: Fabric
spotultra_id: "336"
operation_id: Items_ListGraphQuerySets
capability: graph/graph-queryset/list
method: GET
path: /v1/workspaces/{workspaceId}/graphQuerySets
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 336 — Items_ListGraphQuerySets

## Spec source

`tools/sources/authoring/graph/actions/graph-queryset.json` — the operation located by `"x-spotultra-spotultra-id": "336"` on the fabric plane.

## Documentation sources

### `tools/sources/authoring/graph/actions/graph-queryset.json` (spec record)

"Returns a list of graph querysets from the specified workspace. This API supports pagination." (`paths["/v1/workspaces/{workspaceId}/graphQuerySets"]["get"].summary`, `paths["/v1/workspaces/{workspaceId}/graphQuerySets"]["get"].description`)
"The caller must have a *viewer* workspace role." (`paths["/v1/workspaces/{workspaceId}/graphQuerySets"]["get"].description`)
Required Delegated Scopes: "Workspace.Read.All or Workspace.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/graphQuerySets"]["get"].description`)
URI parameters: `workspaceId` (path, required, uuid); `recursive` (query, boolean, "Lists items in a folder and its nested folders, or just a folder only... The default value is true." (`paths["/v1/workspaces/{workspaceId}/graphQuerySets"]["get"].parameters[1].description`)); `rootFolderId` (query, uuid, "This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder." (`paths["/v1/workspaces/{workspaceId}/graphQuerySets"]["get"].parameters[2].description`)); `continuationToken` (query, string, "A token for retrieving the next page of results." (`paths["/v1/workspaces/{workspaceId}/graphQuerySets"]["get"].parameters[3].description`)).
429 Too Many Requests: "The service rate limit was exceeded. The server returns a `Retry-After` header indicating, in seconds, how long the client must wait before sending additional requests." (`paths["/v1/workspaces/{workspaceId}/graphQuerySets"]["get"].responses["429"].description`)
Other error codes: "InvalidItemType - Invalid item type." (`paths["/v1/workspaces/{workspaceId}/graphQuerySets"]["get"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/graphqueryset/items/list-graph-query-sets

Supported identities: User — Yes; Service principal and Managed identities — Yes.
200 OK response type: GraphQuerySets, containing `value` (array of GraphQuerySet), `continuationToken`, `continuationUri`.
GraphQuerySet fields: `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, `sensitivityLabel`.

## Upstream change

The spec copy was brought to `graphQuerySet/swagger.json` paths["/workspaces/{workspaceId}/graphQuerySets"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+logicalId]`
- `response.variants[200].members[value].items.members[+defaultIdentity.groupDetails.groupType]`
- `response.variants[200].members[value].items.members[+defaultIdentity.servicePrincipalDetails.aadAppId]`
- `response.variants[200].members[value].items.members[+defaultIdentity.servicePrincipalProfileDetails.parentPrincipal]`
- `response.variants[200].members[value].items.members[+defaultIdentity.userDetails.userPrincipalName]`
- `response.variants[200].discriminators`
