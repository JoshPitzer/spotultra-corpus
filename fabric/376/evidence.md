---
plane: Fabric
spotultra_id: "376"
operation_id: Items_MoveItem
capability: fabric-items/item/move
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/move
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 376 — Items_MoveItem

## Spec source

`tools/sources/authoring/fabric-items/actions/item.json` — the operation located by `"x-spotultra-spotultra-id": "376"` on the Fabric plane.

## Documentation sources

### https://github.com/MicrosoftDocs/fabric-docs/blob/117562257ca0b91d0b8002314ea1e0288c9b85b9/docs/onelake/security/authorized-access-for-principal-reference.md

"This API is part of a Preview release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use."

### `tools/sources/authoring/fabric-items/actions/item.json` (spec record)

"Moves the specified item to a folder within the same workspace. Child items are moved with their parent item. You can't move a child item without its parent item." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/move"]["post"].description`)
"The caller must have *contributor* or higher role on the workspace." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/move"]["post"].description`)
Required Delegated Scopes: "Workspace.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/move"]["post"].description`)
Request Body: `targetFolderId` — "The destination folder ID. If not provided, the workspace is used as the destination folder." (`definitions["platform.MoveItemRequest"].properties.targetFolderId.description`)
Default error codes: "ItemNotFound - The requested item was not found." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/move"]["post"].responses.default.description`), "FolderNotFound - Could not find the requested folder." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/move"]["post"].responses.default.description`), "CannotMoveChildOnly - Child item can't be moved without its parent item." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/move"]["post"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/items/move-item

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Response schema `MovedItems` returns a `value` array of `Item` objects reflecting the moved item(s) and their new `folderId` (or no `folderId` when moved to the workspace root).

## Upstream change

The spec copy was brought to `platform/swagger.json` paths["/workspaces/{workspaceId}/items/{itemId}/move"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+logicalId]`
