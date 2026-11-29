---
plane: Fabric
spotultra_id: "340"
operation_id: Items_UpdateGraphQuerySet
capability: graph/graph-queryset/update
method: PATCH
path: /v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 340 — Items_UpdateGraphQuerySet

## Spec source

`tools/sources/authoring/graph/actions/graph-queryset.json` — the operation located by `"x-spotultra-spotultra-id": "340"` on the fabric plane.

## Documentation sources

### `tools/sources/authoring/graph/actions/graph-queryset.json` (spec record)

"Updates the properties of the specified GraphQuerySet." (`paths["/v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}"]["patch"].summary`)
"The caller must have *read and write* permissions for the workspace." (`paths["/v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}"]["patch"].description`)
Required Delegated Scopes: "Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}"]["patch"].description`)
Request body: `description` (string, "The GraphQuerySet description. Maximum length is 256 characters." (`definitions["graphQuerySet.CreateGraphQuerySetRequest"].properties.description.description`)), `displayName` (string, "The GraphQuerySet display name. The display name must follow naming rules according to item type." (`definitions["graphQuerySet.CreateGraphQuerySetRequest"].properties.displayName.description`)).
Other error codes: "ItemNotFound - The requested item was not found." (`paths["/v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}"]["patch"].responses.default.description`), "InvalidRequest - Invalid update request." (`paths["/v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}"]["patch"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/graphqueryset/items/update-graph-query-set

Supported identities: User — Yes; Service principal and Managed identities — Yes.
URI parameters: `graphQuerySetId` (path, required, uuid); `workspaceId` (path, required, uuid).
200 OK response type: GraphQuerySet.
429 Too Many Requests with Retry-After header.

## Upstream change

The spec copy was brought to `graphQuerySet/swagger.json` paths["/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}"].patch in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
- `response.variants[200].members[+defaultIdentity.groupDetails.groupType]`
- `response.variants[200].members[+defaultIdentity.servicePrincipalDetails.aadAppId]`
- `response.variants[200].members[+defaultIdentity.servicePrincipalProfileDetails.parentPrincipal]`
- `response.variants[200].members[+defaultIdentity.userDetails.userPrincipalName]`
- `response.variants[200].discriminators`
