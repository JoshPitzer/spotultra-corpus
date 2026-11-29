---
plane: Fabric
spotultra_id: "828"
operation_id: Refresh_RefreshCatalogMetadata
capability: mirroring/mirrored-catalog/refresh-catalog-metadata
method: POST
path: /v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}/refreshCatalogMetadata
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 828 — Refresh_RefreshCatalogMetadata

## 1. Picking up a new namespace at the source

A data team creates a new namespace with tables in their Iceberg catalog. They call `fabric/828` on the mirrored catalog, follow the 202 operation until it completes, and then check with `fabric/781` that the new tables are listed.

## 2. Refresh as a deployment step

A deployment pipeline changes tables in the source catalog and then calls `fabric/828` so the mirrored catalog reflects the change before downstream reports run. It confirms the item is healthy with `fabric/780` afterwards.

## 3. Removing dropped tables from the mirror

Several obsolete tables were dropped at the source but still show in the mirrored catalog. An engineer runs `fabric/828` to resynchronize namespace and table metadata, then reviews per-table status with `fabric/781`.
