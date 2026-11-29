---
plane: Fabric
spotultra_id: "449"
operation_id: Items_DeleteMirroredCatalog
capability: mirroring/mirrored-catalog/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 449 — Items_DeleteMirroredCatalog

## Spec source

`tools/sources/authoring/mirroring/actions/mirrored-catalog.json` — the operation located by `"x-spotultra-spotultra-id": "449"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/mirroring/actions/mirrored-catalog.json` (spec record)

Deletes the specified MirroredCatalog. (`paths["/v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}"]["delete"].summary`)
Note: MirroredCatalog item is currently in Preview. (`paths["/v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}"]["delete"].description`)
Permissions: the caller must have *write* permissions for the mirrored catalog. (`paths["/v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}"]["delete"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}"]["delete"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/mirroredcatalog/items/delete-mirrored-catalog

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `DELETE https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}`.
URI parameters: `workspaceId` and `mirroredCatalogId`, both required path UUIDs.
Responses: 200 OK on success with no response body.
429 response returns a `Retry-After` header.
Common error: `ItemNotFound` — the requested item was not found.
