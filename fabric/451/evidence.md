---
plane: Fabric
spotultra_id: "451"
operation_id: Items_UpdateMirroredCatalog
capability: mirroring/mirrored-catalog/update
method: PATCH
path: /v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 451 — Items_UpdateMirroredCatalog

## Spec source

`tools/sources/authoring/mirroring/actions/mirrored-catalog.json` — the operation located by `"x-spotultra-spotultra-id": "451"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/mirroring/actions/mirrored-catalog.json` (spec record)

Updates the properties of the specified MirroredCatalog. (`paths["/v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}"]["patch"].summary`)
Note: MirroredCatalog item is currently in Preview. (`paths["/v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}"]["delete"].description`)
Permissions: the caller must have *read and write* permissions for the mirrored catalog. (`paths["/v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}"]["patch"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}"]["patch"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/mirroredcatalog/items/update-mirrored-catalog

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `PATCH https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}`.
Request body (`UpdateMirroredCatalogRequest`): `displayName` and `description` only — both optional. The `properties` block (`sourceType`, `connectionId`, `scope`, `oneLakeTablesPath`, `sqlEndpointProperties`) is not part of this request body; those are read-only fields returned by get, and the mirroring scope/connection itself is governed by the item's separate definition, not this update.
Sample request updates only `displayName` and `description`; the sample response shows the item's `properties` (source connection, scope, SQL endpoint) unchanged from before the update.
Responses: 200 OK returns the updated `MirroredCatalog`.
429 response returns a `Retry-After` header.
Common errors: `ItemNotFound`, `InvalidRequest` — invalid update request.

## Service behaviour

The upstream spec marks every request member optional and states no rule that a request must send
one. This operation itself was not sent an empty body. On 2026-12-17 (UTC), in a development
tenant, the AppBackend, DataBuildToolJob and EventSchemaSet updates (Fabric 151, 194 and 275),
which take the same optional `displayName` and `description`, were each sent with an empty body,
and each answered 400 with error code `InvalidInput` and the detail `InvalidParameter`:
`UpdateArtifactRequest should have at least one valid field to update`. That detail names Fabric's
shared item update request rather than one item type, so the spec copy gives `mirroredCatalog.UpdateMirroredCatalogRequest`
`minProperties: 1` too, and the contract's body root carries `min_properties: 1`: a request must
send at least one of `displayName` and `description`.

## Upstream change

The spec copy was brought to `mirroredCatalog/swagger.json` paths["/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}"].patch in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
