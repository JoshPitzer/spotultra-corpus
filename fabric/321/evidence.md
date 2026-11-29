---
plane: Fabric
spotultra_id: "321"
operation_id: Items_DeleteGraphModel
capability: graph/graph-model/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/graphModels/{graphModelId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 321 — Items_DeleteGraphModel

## Spec source

`tools/sources/authoring/graph/actions/graph-model.json` — the operation located by `"x-spotultra-spotultra-id": "321"` on the fabric plane.

## Documentation sources

### `tools/sources/authoring/graph/actions/graph-model.json` (spec record)

Deletes the specified GraphModel. (`paths["/v1/workspaces/{workspaceId}/graphModels/{graphModelId}"]["delete"].summary`)
GraphModel item is currently in Preview. (`paths["/v1/workspaces/{workspaceId}/graphModels/{graphModelId}"]["delete"].description`)
Permissions: The caller must have *write* permissions for the GraphModel. (`paths["/v1/workspaces/{workspaceId}/graphModels/{graphModelId}"]["delete"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/graphModels/{graphModelId}"]["delete"].description`)
URI parameter `hardDelete`: "Specifies whether to perform a hard delete. When set to `true`, the item is permanently deleted and cannot be recovered. When set to `false` or not specified, the item is soft-deleted if the item type supports it." (`paths["/v1/workspaces/{workspaceId}/graphModels/{graphModelId}"]["delete"].parameters[2].description`)
Responses: 200 OK — "Request completed successfully." (`paths["/v1/workspaces/{workspaceId}/graphModels/{graphModelId}"]["delete"].responses["200"].description`) 429 Too Many Requests — rate limit exceeded, with `Retry-After` header.
Common error codes: ItemNotFound - The requested item was not found; InsufficientWorkspaceRole - User doesn't have sufficient workspace role; FeatureNotAvailable - This could be due to the soft deletion feature not being available; UnsupportedItemType - This could be due to the soft deletion feature not supported by the requested item type; TenantSwitchDisabled - This could be due to the soft deletion feature being disabled by the tenant admin; InvalidTargetItemStateForSoftDeletion - The item is in invalid states for soft deletion; InvalidParentItemStateForSoftDeletion - The item's parent item is not in Active state. (`paths["/v1/workspaces/{workspaceId}/graphModels/{graphModelId}"]["delete"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/graphmodel/items/delete-graph-model

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `DELETE https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/graphModels/{graphModelId}`, optionally with a `hardDelete` query parameter.
