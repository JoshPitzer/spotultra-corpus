---
plane: Fabric
spotultra_id: "348"
operation_id: Items_DeleteItem
capability: fabric-items/item/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/items/{itemId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 348 — Items_DeleteItem

## Spec source

`tools/sources/authoring/fabric-items/actions/item.json` — the operation located by `"x-spotultra-spotultra-id": "348"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/fabric-items/actions/item.json` (spec record)

"Deletes the specified item. This API is supported for a number of item types... The default behavior is to soft delete the item for supported item types." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}"]["delete"].summary`, `paths["/v1/workspaces/{workspaceId}/items/{itemId}"]["delete"].description`)
Note: "The soft-deleted items will be counted toward the maximum number of items allowed in each workspace." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}"]["delete"].description`)
"The caller must have *write* permissions for the item for soft deletion. The caller must have workspace *Admin* role assigned for hard/permanent deletion." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}"]["delete"].description`)
Required Delegated Scopes: "Generic scope: Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/items/{itemId}"]["delete"].description`) or "Specific scope: *itemType*.ReadWrite.All (for example: Notebook.ReadWrite.All)" (`paths["/v1/workspaces/{workspaceId}/items/{itemId}"]["delete"].description`).
Optional query parameter `hardDelete`: "Specifies whether to perform a hard delete. When set to `true`, the item is permanently deleted and cannot be recovered. When set to `false` or not specified, the item is soft-deleted if the item type supports it." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}"]["delete"].parameters[2].description`)
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — "When the item type in the call is supported... For example, semantic models are supported." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}"]["delete"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/items/delete-item

Default error codes include: "ItemNotFound", "InsufficientWorkspaceRole", "FeatureNotAvailable", "UnsupportedItemType", "TenantSwitchDisabled", "InvalidTargetItemStateForSoftDeletion", "InvalidParentItemStateForSoftDeletion".
