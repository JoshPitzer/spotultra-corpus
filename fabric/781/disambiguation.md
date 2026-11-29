---
plane: Fabric
spotultra_id: "781"
operation_id: Monitoring_ListTablesMirroringStatus
capability: mirroring/mirrored-catalog/tables-mirroring-status
method: GET
path: /v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}/tablesMirroringStatus
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 781 — Monitoring_ListTablesMirroringStatus

## Commonly confused with

### Fabric 455 — Monitoring_Tables_Mirroring_Status_(beta)

`fabric/455` is the beta twin of this operation, called with `beta=true`. Microsoft no longer publishes that beta version; this released operation replaces it and takes no `beta` parameter.

Choose Fabric 455 when: you are maintaining an older integration that still calls the beta endpoint and cannot yet move to the released one.

### Fabric 780 — Monitoring_GetMirroringStatus

`fabric/780` gives one overall status for the catalog; this operation breaks it down per table.

Choose Fabric 780 when: you only need the catalog's overall health.

### Fabric 464 — Mirroring_GetTablesMirroringStatus

`fabric/464` reports per-table mirroring status for a mirrored database item; this operation is for mirrored catalog items.

Choose Fabric 464 when: the item is a mirrored database.

### Fabric 760 — Discovery_ListTables

`fabric/760` lists the tables available in a scope of the source catalog; this operation reports the status of tables being mirrored.

Choose Fabric 760 when: you are choosing tables to mirror rather than checking mirrored ones.
