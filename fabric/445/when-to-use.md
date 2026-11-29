---
plane: Fabric
spotultra_id: "445"
operation_id: Refresh_RefreshCatalogMetadata
capability: mirroring/mirrored-azure-databricks-catalog/refresh-catalog-metadata
method: POST
path: /v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs/{mirroredAzureDatabricksCatalogId}/refreshCatalogMetadata
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 445 — Refresh_RefreshCatalogMetadata

## Use this when

- You just added or removed schemas or tables in the source Azure Databricks catalog and want a specific mirrored item to pick up that change right now.
- A specific mirrored Azure Databricks catalog has automatic sync disabled and its metadata hasn't been updated recently.
- You want to force an immediate metadata refresh on a specific mirrored Azure Databricks catalog rather than waiting for its next scheduled automatic sync.
- You're troubleshooting why a mirrored Azure Databricks catalog's tables don't match the source catalog and want to trigger a fresh sync attempt.
- You've just changed which schemas or tables are selected for a specific mirrored Azure Databricks catalog and want that selection applied immediately.
