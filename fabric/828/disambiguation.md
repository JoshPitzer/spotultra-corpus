---
plane: Fabric
spotultra_id: "828"
operation_id: Refresh_RefreshCatalogMetadata
capability: mirroring/mirrored-catalog/refresh-catalog-metadata
method: POST
path: /v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}/refreshCatalogMetadata
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 828 — Refresh_RefreshCatalogMetadata

## Commonly confused with

### Fabric 454 — Refresh_Refresh_Catalog_Metadata_(beta)

`fabric/454` is the beta twin of this operation, called with `beta=true`. Microsoft no longer publishes that beta version; this released operation replaces it and takes no `beta` parameter.

Choose Fabric 454 when: you are maintaining an older integration that still calls the beta endpoint and cannot yet move to the released one.

### Fabric 445 — Refresh_RefreshCatalogMetadata

`fabric/445` refreshes catalog metadata for a mirrored Azure Databricks catalog; this operation refreshes a MirroredCatalog item from an Iceberg REST catalog.

Choose Fabric 445 when: the item is a mirrored Azure Databricks catalog.

### Fabric 780 — Monitoring_GetMirroringStatus

`fabric/780` reads the mirrored catalog's overall status and changes nothing; this operation starts a metadata refresh.

Choose Fabric 780 when: you only want to check health, not trigger a sync.
