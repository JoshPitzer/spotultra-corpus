---
plane: Fabric
spotultra_id: "337"
operation_id: Items_CreateGraphQuerySet
capability: graph/graph-queryset/create
method: POST
path: /v1/workspaces/{workspaceId}/graphQuerySets
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 337 — Items_CreateGraphQuerySet

## Spec source

`tools/sources/authoring/graph/actions/graph-queryset.json` — the operation located by `"x-spotultra-spotultra-id": "337"` on the fabric plane.

## Documentation sources

### `tools/sources/authoring/graph/actions/graph-queryset.json` (spec record)

"Creates a GraphQuerySet in the specified workspace. This API supports long running operations (LRO)." (`paths["/v1/workspaces/{workspaceId}/graphQuerySets"]["post"].summary`, `paths["/v1/workspaces/{workspaceId}/graphQuerySets"]["post"].description`)
"To create GraphQuerySet with a public definition, refer to [GraphQuerySet] article." (`paths["/v1/workspaces/{workspaceId}/graphQuerySets"]["post"].description`)
"The caller must have a *contributor* workspace role." (`paths["/v1/workspaces/{workspaceId}/graphQuerySets"]["post"].description`)
Required Delegated Scopes: "Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/graphQuerySets"]["post"].description`)
Limitations: "To create a GraphQuerySet the workspace must be on a supported Fabric capacity." (`paths["/v1/workspaces/{workspaceId}/graphQuerySets"]["post"].description`)
Request body: `displayName` (required string, "must follow naming rules according to item type" (`definitions["graphQuerySet.CreateGraphQuerySetRequest"].properties.displayName.description`)), `definition` (GraphQuerySetPublicDefinition), `description` (string, max 256 characters), `sensitivityLabelSettings` (SensitivityLabelSettings).
Responses: 201 Created returns GraphQuerySet; 202 Accepted ("Request accepted, GraphQuerySet provisioning in progress." (`paths["/v1/workspaces/{workspaceId}/graphQuerySets"]["post"].responses["202"].description`)) with Location, x-ms-operation-id, and Retry-After headers; 429 Too Many Requests with Retry-After header; other error codes "InvalidItemType - Item type is invalid" (`paths["/v1/workspaces/{workspaceId}/graphQuerySets"]["post"].responses.default.description`), "ItemDisplayNameAlreadyInUse - Item display name is already used." (`paths["/v1/workspaces/{workspaceId}/graphQuerySets"]["post"].responses.default.description`), "CorruptedPayload - The provided payload is corrupted." (`paths["/v1/workspaces/{workspaceId}/graphQuerySets"]["post"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/graphqueryset/items/create-graph-query-set

Supported identities: User — Yes; Service principal and Managed identities — Yes.

### https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/graph-queryset-definition

The article breaks down how Graph QuerySet item definitions are structured.
Definition parts: `graphInstanceObjectId` (Guid, required) is the object ID of the graph the queries run against; `graphInstanceFolderObjectId` (Guid, required) is the ID of the folder that holds that graph; `queries` (Query[], required).
A Query has `displayName`, `id`, `queryMode` ("GQLCode" or "VisualDiagram"), `GqlQueryText`, `nodes` (Node[]), `edges` (Edge[]).

## Upstream change

The spec copy was brought to `graphQuerySet/swagger.json` paths["/workspaces/{workspaceId}/graphQuerySets"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[201].members[+logicalId]`
- `response.variants[201].members[+defaultIdentity.groupDetails.groupType]`
- `response.variants[201].members[+defaultIdentity.servicePrincipalDetails.aadAppId]`
- `response.variants[201].members[+defaultIdentity.servicePrincipalProfileDetails.parentPrincipal]`
- `response.variants[201].members[+defaultIdentity.userDetails.userPrincipalName]`
- `response.variants[201].discriminators`
