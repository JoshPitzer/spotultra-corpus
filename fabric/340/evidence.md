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

## Service behaviour

The upstream spec marks every request member optional and states no rule that a request must send
one. This operation itself was not sent an empty body. On 2026-12-17 (UTC), in a development
tenant, the AppBackend, DataBuildToolJob and EventSchemaSet updates (Fabric 151, 194 and 275),
which take the same optional `displayName` and `description`, were each sent with an empty body,
and each answered 400 with error code `InvalidInput` and the detail `InvalidParameter`:
`UpdateArtifactRequest should have at least one valid field to update`. That detail names Fabric's
shared item update request rather than one item type, so the spec copy gives `graphQuerySet.UpdateGraphQuerySetRequest`
`minProperties: 1` too, and the contract's body root carries `min_properties: 1`: a request must
send at least one of `displayName` and `description`.

A second refusal concerns the query set's content. On 2026-12-17 (UTC), in the same tenant, this
operation was sent a new `displayName` for a GraphQuerySet created by Fabric 337 with no
definition. It answered 400 with error code `GraphQuerySetPayloadEmpty` and the message
`UpdateArtifactAsync: GraphQuerySetUpdate.UserError.GraphQuerySetEmpty: Query set payload is empty,
cannot update artifact.` A GraphQuerySet with no definition cannot be renamed or re-described; it
needs a definition first (Fabric 342, or Fabric 337 with a definition). The contract cannot
express this condition, so the card states it.

## Upstream change

The spec copy was brought to `graphQuerySet/swagger.json` paths["/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}"].patch in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
- `response.variants[200].members[+defaultIdentity.groupDetails.groupType]`
- `response.variants[200].members[+defaultIdentity.servicePrincipalDetails.aadAppId]`
- `response.variants[200].members[+defaultIdentity.servicePrincipalProfileDetails.parentPrincipal]`
- `response.variants[200].members[+defaultIdentity.userDetails.userPrincipalName]`
- `response.variants[200].discriminators`
