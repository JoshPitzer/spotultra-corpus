---
plane: Fabric
spotultra_id: "828"
operation_id: Refresh_RefreshCatalogMetadata
capability: mirroring/mirrored-catalog/refresh-catalog-metadata
method: POST
path: /v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}/refreshCatalogMetadata
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 828 — Refresh_RefreshCatalogMetadata

## Use this when

- Namespaces or tables were added or removed in the source catalog and I want the mirror to pick that up now.
- I'm automating a source schema change and want the mirrored catalog synced as the last step.
- New tables are missing from the mirrored catalog and I want to force a metadata sync.
- I want to refresh catalog metadata without the beta flag.
