---
plane: Fabric
spotultra_id: "450"
operation_id: Items_GetMirroredCatalog
capability: mirroring/mirrored-catalog/get
method: GET
path: /v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 450 — Items_GetMirroredCatalog

## Operation

GET `/v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the basic properties of one specific Mirrored Catalog item, identified by its ID, within a specified workspace. A Mirrored Catalog mirrors an Iceberg REST Catalog's namespace and table structure into OneLake without moving the underlying data. This call reads the item's stored metadata and mirroring configuration summary — it does not read the live mirroring health or per-table sync state, and it does not return the full definition payload (source connection and mounted-tables list) used to build the item.

## What it returns or changes

The response is a `MirroredCatalog` object: `id`, `displayName`, `description`, `type` (`MirroredCatalog`), `workspaceId`, and a `properties` block with `sourceType` (e.g. `DremioIcebergCatalog`), `connectionId`, `scope` (the mirrored namespace hierarchy), `oneLakeTablesPath` (the OneLake location of the mirrored tables), and `sqlEndpointProperties` (the auto-provisioned SQL analytics endpoint's ID, connection string, and provisioning status). This call makes no changes to tenant state.

## Who can call it and at what scope

The result is scoped to the single Mirrored Catalog item named by `mirroredCatalogId` inside the workspace named by `workspaceId`. The caller must have *read* permissions for that specific mirrored catalog. Required delegated scopes are `Item.Read.All` or `Item.ReadWrite.All`. Supported identities are Microsoft Entra users, service principals, and managed identities.

## Limitations

The MirroredCatalog item type is currently in Preview. A 429 response includes a `Retry-After` header. The documented common error is `ItemNotFound` when the referenced item doesn't exist.
