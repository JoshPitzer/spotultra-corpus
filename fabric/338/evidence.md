---
plane: Fabric
spotultra_id: "338"
operation_id: Items_DeleteGraphQuerySet
capability: graph/graph-queryset/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 338 — Items_DeleteGraphQuerySet

## Spec source

`tools/sources/authoring/graph/actions/graph-queryset.json` — the operation located by `"x-spotultra-spotultra-id": "338"` on the fabric plane.

## Documentation sources

### `tools/sources/authoring/graph/actions/graph-queryset.json` (spec record)

"Deletes the specified GraphQuerySet." (`paths["/v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}"]["delete"].summary`)
"The caller must have *write* permissions for the workspace." (`paths["/v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}"]["delete"].description`)
Required Delegated Scopes: "Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}"]["delete"].description`)
URI parameters: `graphQuerySetId` (path, required, uuid); `workspaceId` (path, required, uuid); `hardDelete` (query, boolean, "Specifies whether to perform a hard delete. When set to `true`, the item is permanently deleted and cannot be recovered. When set to `false` or not specified, the item is soft-deleted if the item type supports it." (`paths["/v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}"]["delete"].parameters[2].description`)).
200 OK: "Request completed successfully." (`paths["/v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}"]["delete"].responses["200"].description`) (no response body defined).
Other error codes: "ItemNotFound - The requested item was not found." (`paths["/v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}"]["delete"].responses.default.description`), "InsufficientWorkspaceRole - User doesn't have sufficient workspace role." (`paths["/v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}"]["delete"].responses.default.description`), "FeatureNotAvailable - This could be due to the soft deletion feature not being available." (`paths["/v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}"]["delete"].responses.default.description`), "UnsupportedItemType - This could be due to the soft deletion feature not supported by the requested item type." (`paths["/v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}"]["delete"].responses.default.description`), "TenantSwitchDisabled - This could be due to the soft deletion feature being disabled by the tenant admin." (`paths["/v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}"]["delete"].responses.default.description`), "InvalidTargetItemStateForSoftDeletion - The item is in invalid states for soft deletion." (`paths["/v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}"]["delete"].responses.default.description`), "InvalidParentItemStateForSoftDeletion - The item's parent item is not in Active state." (`paths["/v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}"]["delete"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/graphqueryset/items/delete-graph-query-set

Supported identities: User — Yes; Service principal and Managed identities — Yes.
429 Too Many Requests with Retry-After header.
