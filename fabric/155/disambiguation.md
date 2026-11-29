---
plane: Fabric
spotultra_id: "155"
operation_id: Discovery_DiscoverCatalogs
capability: mirroring/discovery/discover-catalogs
method: GET
path: /v1/workspaces/{workspaceId}/azureDatabricks/catalogs
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 155 — Discovery_DiscoverCatalogs

## Commonly confused with

### Fabric 156 — Discovery_DiscoverSchemas

This sibling browses the schemas within one already-selected catalog, a more specific/nested step than listing top-level catalogs.

Choose Fabric 156 when: a catalog has already been chosen and the next step is to see the schemas inside it.
Choose this operation when: the goal is to see what catalogs exist at all, before any catalog has been chosen.

### Fabric 157 — Discovery_DiscoverTables

This sibling browses the tables within one already-selected schema, an even more specific/nested step.

Choose Fabric 157 when: both a catalog and a schema have already been chosen and the next step is to see the tables inside that schema.
Choose this operation when: no catalog has been chosen yet and the goal is to see the available top-level catalogs.

### Fabric 165 — Discovery_List_Scopes_(beta)

This sibling lists discoverable mirroring "scopes" for a different mirroring mechanism — generic/Iceberg catalog mirroring feeding a MirroredCatalog item, reached via a `connectionId` to a source catalog, not an Azure Databricks Unity Catalog reached via `databricksWorkspaceConnectionId`.

Choose Fabric 165 when: the source system being browsed is a generic/Iceberg catalog being considered for a MirroredCatalog item, not specifically Azure Databricks.
Choose this operation when: the source system is specifically an Azure Databricks workspace's Unity Catalog, reached through a Databricks workspace connection.

### Fabric 166 — Discovery_List_Tables_(beta)

This sibling lists discoverable tables for the same generic/Iceberg-mirroring scope mechanism as Fabric 165, not the Azure-Databricks-specific catalog/schema/table hierarchy this operation browses.

Choose Fabric 166 when: tables need to be browsed within an already-discovered scope of the generic catalog-mirroring mechanism.
Choose this operation when: the goal is to browse Azure Databricks Unity Catalog catalogs specifically, at the top level.
