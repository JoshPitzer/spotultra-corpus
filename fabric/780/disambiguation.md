---
plane: Fabric
spotultra_id: "780"
operation_id: Monitoring_GetMirroringStatus
capability: mirroring/mirrored-catalog/mirroring-status
method: GET
path: /v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}/mirroringStatus
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 780 — Monitoring_GetMirroringStatus

## Commonly confused with

### Fabric 453 — Monitoring_Mirroring_Status_(beta)

`fabric/453` is the beta twin of this operation, called with `beta=true`. Microsoft no longer publishes that beta version; this released operation replaces it and takes no `beta` parameter.

Choose Fabric 453 when: you are maintaining an older integration that still calls the beta endpoint and cannot yet move to the released one.

### Fabric 781 — Monitoring_ListTablesMirroringStatus

`fabric/781` gives the mirroring status of each table; this operation gives one status for the whole catalog.

Choose Fabric 781 when: you need to know which tables are failing or stopped.

### Fabric 463 — Mirroring_GetMirroringStatus

`fabric/463` reports the mirroring status of a mirrored database item (a POST call); this operation is for mirrored catalog items.

Choose Fabric 463 when: the item is a mirrored database, not a mirrored catalog.

### Fabric 450 — Items_GetMirroredCatalog

`fabric/450` returns the mirrored catalog's item properties; this operation returns its live mirroring health.

Choose Fabric 450 when: you need the item's name, description or other properties rather than its status.
