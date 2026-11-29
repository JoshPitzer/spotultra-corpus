---
plane: Fabric
spotultra_id: "783"
operation_id: Items_GetMonitoring
capability: monitoring/monitoring/get
method: GET
path: /v1/workspaces/{workspaceId}/monitoringItems/{monitoringId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 783 — Items_GetMonitoring

## Commonly confused with

### Fabric 782 — Items_ListMonitoringItems

`fabric/782` lists all Monitoring items in a workspace; this operation returns one item by ID.

Choose Fabric 782 when: you don't know the item ID yet.

### Fabric 832 — Items_GetMonitoringDefinition

`fabric/832` returns the item's definition (its configuration parts); this operation returns item properties and the data collection state.

Choose Fabric 832 when: you need the definition content, such as data collection settings.

### Fabric 350 — Items_GetItem

`fabric/350` gets any item through the generic items API; this operation is Monitoring-specific and includes `properties.dataCollectionState`.

Choose Fabric 350 when: you are writing code that handles many item types generically.
