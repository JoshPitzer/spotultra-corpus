---
plane: Fabric
spotultra_id: "803"
operation_id: Items_UpdateMonitoring
capability: monitoring/monitoring/update
method: PATCH
path: /v1/workspaces/{workspaceId}/monitoringItems/{monitoringId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 803 — Items_UpdateMonitoring

## Commonly confused with

### Fabric 833 — Items_UpdateMonitoringDefinition

`fabric/833` replaces the Monitoring definition (data collection settings and other parts); this operation only changes the name and description.

Choose Fabric 833 when: you need to change what is collected or where it goes.

### Fabric 351 — Items_UpdateItem

`fabric/351` updates any item through the generic items API; this operation is the Monitoring-specific update.

Choose Fabric 351 when: you are writing code that updates many item types generically.

### Fabric 831 — DataCollection_Enable

`fabric/831` turns data collection on; this operation cannot change the data collection state.

Choose Fabric 831 when: you want to start data collection.
