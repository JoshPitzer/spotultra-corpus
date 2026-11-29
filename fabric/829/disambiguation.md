---
plane: Fabric
spotultra_id: "829"
operation_id: Items_CreateMonitoring
capability: monitoring/monitoring/create
method: POST
path: /v1/workspaces/{workspaceId}/monitoringItems
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 829 — Items_CreateMonitoring

## Commonly confused with

### Fabric 344 — Items_CreateItem

`fabric/344` creates an item of any type through the generic items API; this operation creates a Monitoring item with Monitoring-specific name rules and definition format.

Choose Fabric 344 when: you are writing code that creates many item types generically.

### Fabric 833 — Items_UpdateMonitoringDefinition

`fabric/833` replaces the definition of an existing Monitoring item; this operation creates a new item.

Choose Fabric 833 when: the item already exists and only its definition must change.

### Fabric 831 — DataCollection_Enable

`fabric/831` starts data collection on an existing item; this operation creates the item.

Choose Fabric 831 when: the item exists and you want it to begin collecting data.
