---
plane: Fabric
spotultra_id: "740"
operation_id: Items_DeleteMonitoring
capability: monitoring/monitoring/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/monitoringItems/{monitoringId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 740 — Items_DeleteMonitoring

## Commonly confused with

### Fabric 830 — DataCollection_Disable

`fabric/830` stops data collection but keeps the Monitoring item and its definition; this operation removes the item itself.

Choose Fabric 830 when: you only want to stop collecting data and may turn it on again later.

### Fabric 348 — Items_DeleteItem

`fabric/348` deletes any item type through the generic items API; this operation is the Monitoring-specific delete.

Choose Fabric 348 when: you are writing type-agnostic cleanup code for many item types.

### Fabric 803 — Items_UpdateMonitoring

`fabric/803` renames or re-describes a Monitoring item; this operation deletes it.

Choose Fabric 803 when: you want to keep the item but change its name or description.
