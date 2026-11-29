---
plane: Fabric
spotultra_id: "831"
operation_id: DataCollection_Enable
capability: monitoring/monitoring/enable-data-collection
method: POST
path: /v1/workspaces/{workspaceId}/monitoringItems/{monitoringId}/enableDataCollection
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 831 — DataCollection_Enable

## Commonly confused with

### Fabric 830 — DataCollection_Disable

`fabric/830` turns data collection off; this operation turns it on.

Choose Fabric 830 when: you want to stop collection or free it up for another item.

### Fabric 833 — Items_UpdateMonitoringDefinition

`fabric/833` changes the data collection settings stored in the definition; this operation only starts collection using those stored settings.

Choose Fabric 833 when: you need to change what is collected or where it is routed.

### Fabric 803 — Items_UpdateMonitoring

`fabric/803` changes the item's name and description and cannot change its data collection state.

Choose Fabric 803 when: you only want to rename or re-describe the item.
