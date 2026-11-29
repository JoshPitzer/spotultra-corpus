---
plane: Fabric
spotultra_id: "831"
operation_id: DataCollection_Enable
capability: monitoring/monitoring/enable-data-collection
method: POST
path: /v1/workspaces/{workspaceId}/monitoringItems/{monitoringId}/enableDataCollection
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 831 — DataCollection_Enable

## 1. Starting collection on a new item

After creating a Monitoring item with `fabric/829` and its data collection settings, an administrator calls `fabric/831` and confirms the state with `fabric/783`.

## 2. Switching the collecting item

A workspace already has an enabled Monitoring item. The administrator disables it with `fabric/830`, because the service will not move collection automatically, and then enables the replacement with `fabric/831`.

## 3. Changing settings, then resuming

An engineer wants collection to go to a different destination. With collection disabled, they update the definition with `fabric/833` and then call `fabric/831`, which starts collection with the stored settings.
