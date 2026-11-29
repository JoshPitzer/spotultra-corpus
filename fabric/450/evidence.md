---
plane: Fabric
spotultra_id: "450"
operation_id: Items_GetMirroredCatalog
capability: mirroring/mirrored-catalog/get
method: GET
path: /v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 450 — Items_GetMirroredCatalog

## Spec source

`tools/sources/authoring/mirroring/actions/mirrored-catalog.json` — the operation located by `"x-spotultra-spotultra-id": "450"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/mirroring/actions/mirrored-catalog.json` (spec record)

Returns properties of the specified MirroredCatalog. (`paths["/v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}"]["get"].summary`)
Note: MirroredCatalog item is currently in Preview. (`paths["/v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}"]["delete"].description`)
Permissions: the caller must have *read* permissions for the mirrored catalog. (`paths["/v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}"]["get"].description`)
Required Delegated Scopes: Item.Read.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/mirroredcatalog/items/get-mirrored-catalog

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}`.
Response is a `MirroredCatalog` object with `id`, `displayName`, `description`, `type` (`MirroredCatalog`), `workspaceId`, and `properties` (`sourceType`, `connectionId`, `scope`, `oneLakeTablesPath`, `sqlEndpointProperties` with `id`, `connectionString`, `provisioningStatus`).
The documented response fills in `properties`: `sourceType` (string), `connectionId` (uuid), `scope` (array of strings), `oneLakeTablesPath` (string), and `sqlEndpointProperties` with `id`, `connectionString` and a `provisioningStatus` reporting the SQL endpoint's provisioning state.
429 response returns a `Retry-After` header.
Common error: `ItemNotFound` — the requested item was not found.

## Upstream change

The spec copy was brought to `mirroredCatalog/swagger.json` paths["/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
