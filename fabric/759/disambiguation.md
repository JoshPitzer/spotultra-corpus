---
plane: Fabric
spotultra_id: "759"
operation_id: Discovery_ListScopes
capability: mirroring/discovery/list-scopes
method: GET
path: /v1/workspaces/{workspaceId}/catalogmirroring/scopes
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 759 — Discovery_ListScopes

## Commonly confused with

### Fabric 165 — Discovery_List_Scopes_(beta)

`fabric/165` is the beta twin of this operation, called with `beta=true`. Microsoft no longer publishes that beta version; this released operation replaces it and takes no `beta` parameter.

Choose Fabric 165 when: you are maintaining an older integration that still calls the beta endpoint and cannot yet move to the released one.

### Fabric 760 — Discovery_ListTables

`fabric/760` lists the tables inside a selected scope; this operation lists the namespaces themselves.

Choose Fabric 760 when: you already have a scope and want the tables in it for table-level selection.

### Fabric 155 — Discovery_DiscoverCatalogs

`fabric/155` discovers catalogs in Azure Databricks Unity Catalog for a mirrored Azure Databricks catalog; this operation browses namespaces of a generic source catalog for a MirroredCatalog item.

Choose Fabric 155 when: the source is an Azure Databricks workspace's Unity Catalog.

### Fabric 448 — Items_CreateMirroredCatalog

`fabric/448` creates the MirroredCatalog item; this operation only finds a scope to use in it.

Choose Fabric 448 when: you have chosen the scope and are ready to create the item.
