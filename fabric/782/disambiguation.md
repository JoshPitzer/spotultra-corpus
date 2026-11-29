---
plane: Fabric
spotultra_id: "782"
operation_id: Items_ListMonitoringItems
capability: monitoring/monitoring/list
method: GET
path: /v1/workspaces/{workspaceId}/monitoringItems
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 782 — Items_ListMonitoringItems

## Commonly confused with

### Fabric 783 — Items_GetMonitoring

`fabric/783` returns one Monitoring item by ID; this operation lists all of them in a workspace.

Choose Fabric 783 when: you already know the item ID.

### Fabric 343 — Items_ListItems

`fabric/343` lists items of all types in a workspace; this operation lists only Monitoring items and includes their data collection state.

Choose Fabric 343 when: you need items of several types at once.

### Fabric 85 — Items_ListItems

`fabric/85` is the admin API that lists items across the tenant; this operation lists Monitoring items in one workspace with workspace permissions.

Choose Fabric 85 when: you are a Fabric administrator listing items tenant-wide.
