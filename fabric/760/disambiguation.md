---
plane: Fabric
spotultra_id: "760"
operation_id: Discovery_ListTables
capability: mirroring/discovery/list-tables
method: GET
path: /v1/workspaces/{workspaceId}/catalogmirroring/tables
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 760 — Discovery_ListTables

## Commonly confused with

### Fabric 166 — Discovery_List_Tables_(beta)

`fabric/166` is the beta twin of this operation, called with `beta=true`. Microsoft no longer publishes that beta version; this released operation replaces it and takes no `beta` parameter.

Choose Fabric 166 when: you are maintaining an older integration that still calls the beta endpoint and cannot yet move to the released one.

### Fabric 759 — Discovery_ListScopes

`fabric/759` lists the namespaces of the source catalog; this operation lists the tables inside one namespace scope.

Choose Fabric 759 when: you still need to find or choose the scope.

### Fabric 157 — Discovery_DiscoverTables

`fabric/157` lists tables in an Azure Databricks Unity Catalog schema for a mirrored Azure Databricks catalog; this operation lists tables of a generic source catalog for a MirroredCatalog item.

Choose Fabric 157 when: the source is Azure Databricks Unity Catalog.

### Fabric 781 — Monitoring_ListTablesMirroringStatus

`fabric/781` reports the mirroring status of tables already in a mirrored catalog; this operation lists tables available in the source, mirrored or not.

Choose Fabric 781 when: you want to know how mirrored tables are doing, not which tables exist.
