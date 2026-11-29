---
plane: Fabric
spotultra_id: "339"
operation_id: Items_GetGraphQuerySet
capability: graph/graph-queryset/get
method: GET
path: /v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 339 — Items_GetGraphQuerySet

## Spec source

`tools/sources/authoring/graph/actions/graph-queryset.json` — the operation located by `"x-spotultra-spotultra-id": "339"` on the fabric plane.

## Documentation sources

### `tools/sources/authoring/graph/actions/graph-queryset.json` (spec record)

"Returns properties of the specified GraphQuerySet." (`paths["/v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}"]["get"].summary`)
"The caller must have *read* permissions for the workspace." (`paths["/v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}"]["get"].description`)
Required Delegated Scopes: "Item.Read.All or Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}"]["get"].description`)
Other error codes: "ItemNotFound - The requested item was not found." (`paths["/v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}"]["get"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/graphqueryset/items/get-graph-query-set

Supported identities: User — Yes; Service principal and Managed identities — Yes.
URI parameters: `graphQuerySetId` (path, required, uuid); `workspaceId` (path, required, uuid).
200 OK response type: GraphQuerySet, with fields `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, `sensitivityLabel`.
429 Too Many Requests with Retry-After header.

## Upstream change

The spec copy was brought to `graphQuerySet/swagger.json` paths["/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
- `response.variants[200].members[+defaultIdentity.groupDetails.groupType]`
- `response.variants[200].members[+defaultIdentity.servicePrincipalDetails.aadAppId]`
- `response.variants[200].members[+defaultIdentity.servicePrincipalProfileDetails.parentPrincipal]`
- `response.variants[200].members[+defaultIdentity.userDetails.userPrincipalName]`
- `response.variants[200].discriminators`
