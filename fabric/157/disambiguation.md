---
plane: Fabric
spotultra_id: "157"
operation_id: Discovery_DiscoverTables
capability: mirroring/discovery/discover-tables
method: GET
path: /v1/workspaces/{workspaceId}/azureDatabricks/catalogs/{catalogName}/schemas/{schemaName}/tables
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 157 — Discovery_DiscoverTables

## Commonly confused with

### Fabric 155 — Discovery_DiscoverCatalogs

This sibling browses the top-level catalogs available through a Databricks connection, a broader/earlier discovery step than this operation.

Choose Fabric 155 when: no catalog has been chosen yet and the goal is to see what catalogs exist at all.
Choose this operation when: a catalog and a schema have both already been chosen and the goal is to see the tables inside that schema.

### Fabric 156 — Discovery_DiscoverSchemas

This sibling browses the schemas within one already-selected catalog, a step before this operation's table-level browsing.

Choose Fabric 156 when: a catalog has been chosen but its schemas haven't been listed yet.
Choose this operation when: a schema within that catalog has already been chosen and its tables need to be listed.

### Fabric 165 — Discovery_List_Scopes_(beta)

This sibling lists discoverable "scopes" for a different mirroring mechanism entirely — generic/Iceberg catalog mirroring feeding a MirroredCatalog item, reached via `connectionId`, not Azure Databricks Unity Catalog reached via `databricksWorkspaceConnectionId`.

Choose Fabric 165 when: the source system is a generic/Iceberg catalog being considered for a MirroredCatalog item, not Azure Databricks specifically.
Choose this operation when: the source system is specifically an Azure Databricks Unity Catalog schema whose tables need listing.

### Fabric 166 — Discovery_List_Tables_(beta)

This sibling is conceptually similar — it also lists tables for browsing before mirroring — but it belongs to the separate generic/Iceberg catalog-mirroring mechanism: it lists tables within a namespace `scope` (discovered via Fabric 165) of a source catalog reached by `connectionId`, feeding a `MirroredCatalog` item, whereas this operation lists tables within an Azure Databricks Unity Catalog `catalogName`/`schemaName` pair reached by `databricksWorkspaceConnectionId`, feeding a `MirroredAzureDatabricksCatalog` item. The two are not redundant; they browse different source systems for different mirrored item types.

Choose Fabric 166 when: the tables to browse live in a generic/Iceberg source catalog already narrowed to a namespace scope, for use with a MirroredCatalog item.
Choose this operation when: the tables to browse live in an Azure Databricks Unity Catalog schema, for use with a Mirrored Azure Databricks Catalog item.
