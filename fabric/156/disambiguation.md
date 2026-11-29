---
plane: Fabric
spotultra_id: "156"
operation_id: Discovery_DiscoverSchemas
capability: mirroring/discovery/discover-schemas
method: GET
path: /v1/workspaces/{workspaceId}/azureDatabricks/catalogs/{catalogName}/schemas
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 156 — Discovery_DiscoverSchemas

## Commonly confused with

### Fabric 155 — Discovery_DiscoverCatalogs

This sibling browses the top-level catalogs available through a Databricks connection, a broader/earlier discovery step than this operation's schema-level browsing.

Choose Fabric 155 when: no catalog has been chosen yet and the goal is to see what catalogs exist at all.
Choose this operation when: a catalog has already been chosen and the next step is to see the schemas inside it.

### Fabric 157 — Discovery_DiscoverTables

This sibling browses the tables within one already-selected schema, a step after this operation's schema-level browsing.

Choose Fabric 157 when: both a catalog and a schema have already been chosen and the goal is to see the tables inside that schema.
Choose this operation when: a catalog has been chosen but its schemas haven't been listed yet.

### Fabric 165 — Discovery_List_Scopes_(beta)

This sibling lists discoverable "scopes" for a different mirroring mechanism — generic/Iceberg catalog mirroring feeding a MirroredCatalog item, reached via `connectionId`, not Azure Databricks Unity Catalog reached via `databricksWorkspaceConnectionId`.

Choose Fabric 165 when: the source system is a generic/Iceberg catalog being considered for a MirroredCatalog item, not Azure Databricks specifically.
Choose this operation when: the source system is specifically an Azure Databricks Unity Catalog catalog whose schemas need browsing.

### Fabric 166 — Discovery_List_Tables_(beta)

This sibling lists discoverable tables for the same generic/Iceberg-mirroring scope mechanism as Fabric 165, a different mechanism from the Azure-Databricks-specific hierarchy this operation is part of.

Choose Fabric 166 when: tables need to be browsed within an already-discovered scope of the generic catalog-mirroring mechanism.
Choose this operation when: the goal is to browse the schemas inside an Azure Databricks Unity Catalog catalog.
