---
plane: Fabric
spotultra_id: "347"
operation_id: Items_BulkMoveItems
capability: fabric-items/bulk/move
method: POST
path: /v1/workspaces/{workspaceId}/items/bulkMove
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 347 — Items_BulkMoveItems

## Spec source

`tools/sources/authoring/fabric-items/actions/bulk.json` — the operation located by `"x-spotultra-spotultra-id": "347"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/fabric-items/actions/bulk.json` (spec record)

Permissions: "The caller must have *contributor* or higher role on the workspace." (`paths["/v1/workspaces/{workspaceId}/items/bulkMove"]["post"].description`)
Required Delegated Scopes: "Workspace.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/items/bulkMove"]["post"].description`)
Limitations: "A single request can't contain more than 50 items." (`paths["/v1/workspaces/{workspaceId}/items/bulkMove"]["post"].description`)
Common error codes: "ItemNotFound - The requested item was not found." (`paths["/v1/workspaces/{workspaceId}/items/bulkMove"]["post"].responses.default.description`), "FolderNotFound - Could not find the requested folder." (`paths["/v1/workspaces/{workspaceId}/items/bulkMove"]["post"].responses.default.description`), "CannotMoveChildOnly - Child item can't be moved without its parent item." (`paths["/v1/workspaces/{workspaceId}/items/bulkMove"]["post"].responses.default.description`) "If request failed, no items are moved." (`paths["/v1/workspaces/{workspaceId}/items/bulkMove"]["post"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/items/bulk-move-items

Moves several items into a folder in one call; each child item goes along with its parent and cannot be moved on its own. Release status: Preview. Production use is discouraged; the API is meant only for development and evaluation work and may still be revised as feedback comes in.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/items/bulkMove`.
Request body: `items` (required array of item ids to move); `targetFolderId` (optional — if not provided, the workspace itself is used as the destination folder).
Response 200 returns `MovedItems`, whose `value` array lists each moved item's id, display name, description, type, workspace id, and (when set) folder id.

## Upstream change

The spec copy was brought to `platform/swagger.json` paths["/workspaces/{workspaceId}/items/bulkMove"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+logicalId]`
- `response.variants[200].members[value].items.members[+defaultIdentity.groupDetails.groupType]`
- `response.variants[200].members[value].items.members[+defaultIdentity.servicePrincipalDetails.aadAppId]`
- `response.variants[200].members[value].items.members[+defaultIdentity.servicePrincipalProfileDetails.parentPrincipal]`
- `response.variants[200].members[value].items.members[+defaultIdentity.userDetails.userPrincipalName]`
- `response.variants[200].discriminators`
