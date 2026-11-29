---
plane: Fabric
spotultra_id: "830"
operation_id: DataCollection_Disable
capability: monitoring/monitoring/disable-data-collection
method: POST
path: /v1/workspaces/{workspaceId}/monitoringItems/{monitoringId}/disableDataCollection
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 830 — DataCollection_Disable

## Commonly confused with

### Fabric 831 — DataCollection_Enable

`fabric/831` turns data collection on; this operation turns it off.

Choose Fabric 831 when: you want to start or resume collection.

### Fabric 740 — Items_DeleteMonitoring

`fabric/740` deletes the Monitoring item entirely; this operation keeps the item and its definition and only stops collection.

Choose Fabric 740 when: you no longer need the item at all.

### Fabric 833 — Items_UpdateMonitoringDefinition

`fabric/833` changes the data collection settings in the definition; this operation leaves the definition unchanged and only stops collection.

Choose Fabric 833 when: you want to change what is collected or where it goes.
