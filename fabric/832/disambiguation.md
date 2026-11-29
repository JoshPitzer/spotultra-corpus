---
plane: Fabric
spotultra_id: "832"
operation_id: Items_GetMonitoringDefinition
capability: monitoring/monitoring/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/monitoringItems/{monitoringId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 832 — Items_GetMonitoringDefinition

## Commonly confused with

### Fabric 783 — Items_GetMonitoring

`fabric/783` returns item properties and the data collection state; this operation returns the definition content.

Choose Fabric 783 when: you only need the name, folder or whether collection is enabled.

### Fabric 833 — Items_UpdateMonitoringDefinition

`fabric/833` writes a new definition; this operation reads the current one.

Choose Fabric 833 when: you want to change the definition.

### Fabric 365 — Items_GetItemDefinition

`fabric/365` gets the definition of any item through the generic items API; this operation is Monitoring-specific.

Choose Fabric 365 when: you are writing code that exports definitions of many item types.
