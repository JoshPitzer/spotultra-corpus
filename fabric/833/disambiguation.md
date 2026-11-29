---
plane: Fabric
spotultra_id: "833"
operation_id: Items_UpdateMonitoringDefinition
capability: monitoring/monitoring/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/monitoringItems/{monitoringId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 833 — Items_UpdateMonitoringDefinition

## Commonly confused with

### Fabric 803 — Items_UpdateMonitoring

`fabric/803` changes only the name and description; this operation replaces the definition.

Choose Fabric 803 when: you only need to rename or re-describe the item.

### Fabric 832 — Items_GetMonitoringDefinition

`fabric/832` reads the current definition; this operation writes a new one.

Choose Fabric 832 when: you want to see or export the definition without changing it.

### Fabric 383 — Items_UpdateItemDefinition

`fabric/383` updates the definition of any item through the generic items API; this operation is Monitoring-specific.

Choose Fabric 383 when: you are writing code that deploys definitions of many item types.

### Fabric 831 — DataCollection_Enable

`fabric/831` starts data collection with the stored settings; this operation changes those settings but does not start collection.

Choose Fabric 831 when: the settings are already right and you only want collection on.
