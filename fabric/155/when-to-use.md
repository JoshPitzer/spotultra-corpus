---
plane: Fabric
spotultra_id: "155"
operation_id: Discovery_DiscoverCatalogs
capability: mirroring/discovery/discover-catalogs
method: GET
path: /v1/workspaces/{workspaceId}/azureDatabricks/catalogs
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 155 — Discovery_DiscoverCatalogs

## Use this when

- You're setting up a Mirrored Azure Databricks Catalog and need to see which Unity Catalog catalogs are available through a given Databricks connection before choosing one.
- You want to confirm a specific catalog exists in the source Databricks workspace before configuring mirroring against it.
- You're browsing an external Databricks environment's top-level catalog structure through an already-configured Databricks workspace connection.
- You need the exact catalog name or storage location before drilling into its schemas.
- You have viewer access to the Fabric workspace and want to explore what's available to mirror without creating anything yet.
