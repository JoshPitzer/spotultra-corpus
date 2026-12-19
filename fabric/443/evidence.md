---
plane: Fabric
spotultra_id: "443"
operation_id: Items_UpdateMirroredAzureDatabricksCatalog
capability: mirroring/mirrored-azure-databricks-catalog/update
method: PATCH
path: /v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs/{mirroredAzureDatabricksCatalogId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 443 — Items_UpdateMirroredAzureDatabricksCatalog

## Spec source

`tools/sources/authoring/mirroring/actions/mirrored-azure-databricks-catalog.json` — the operation located by `"x-spotultra-spotultra-id": "443"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/mirroring/actions/mirrored-azure-databricks-catalog.json` (spec record)

Permissions: the caller must have *read and write* permissions for the mirrored azure databricks catalog. (`paths["/v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs/{mirroredAzureDatabricksCatalogId}"]["patch"].description`)
Required Delegated Scopes: MirroredAzureDatabricksCatalog.ReadWrite.All or Item.ReadWrite.All. "Item.Execute.All is required if you are updating AutoSync property." (`paths["/v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs/{mirroredAzureDatabricksCatalogId}"]["patch"].description`)

### https://github.com/MicrosoftDocs/fabric-docs/blob/117562257ca0b91d0b8002314ea1e0288c9b85b9/docs/mirroring/azure-databricks.md

"When you create a new mirrored database from Azure Databricks in Fabric, by default, the Automatically sync future catalog changes for the selected schema is enabled." — describing the AutoSync behavior this operation can toggle.

### https://learn.microsoft.com/en-us/rest/api/fabric/mirroredazuredatabrickscatalog/items/update-mirrored-azure-databricks-catalog

Updates the properties of the specified mirroredAzureDatabricksCatalog. Mirrored Azure Databricks Catalog item is currently in Preview.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `PATCH https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs/{mirroredAzureDatabricksCatalogId}`.
Request body: `displayName` (optional string), `description` (optional, max 256 characters), `properties` (optional `MirroredAzureDatabricksCatalogUpdatePayload` — `autoSync`, `mirroringMode`, `storageConnectionId`).
The `MirroredAzureDatabricksCatalogUpdatePayload` does not include `catalogName` or `databricksWorkspaceConnectionId` — only `autoSync`, `mirroringMode`, and `storageConnectionId` are updatable through this payload.
200 response returns the updated `MirroredAzureDatabricksCatalog` object.
429 response returns a `Retry-After` header.
Common error codes: `ItemNotFound` — the requested item was not found; `InvalidRequest` — invalid update request.

## Service behaviour

The upstream spec marks every request member optional and states no rule that a request must send
one. This operation itself was not sent an empty body. On 2026-12-17 (UTC), in a development
tenant, the AppBackend, DataBuildToolJob and EventSchemaSet updates (Fabric 151, 194 and 275),
which take optional `displayName` and `description`, were each sent with an empty body, and each
answered 400 with error code `InvalidInput` and the detail `InvalidParameter`: `UpdateArtifactRequest
should have at least one valid field to update`. That detail names Fabric's shared item update
request rather than one item type, so the spec copy gives `mirroredAzureDatabricksCatalog.UpdateMirroredAzureDatabricksCatalogRequest` `minProperties: 1` too, and
the contract's body root carries `min_properties: 1`: a request must send at least one of
`displayName`, `description` and `properties`.

## Upstream change

The spec copy was brought to `mirroredAzureDatabricksCatalog/swagger.json` paths["/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs/{mirroredAzureDatabricksCatalogId}"].patch in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
