---
plane: Fabric
spotultra_id: "830"
operation_id: DataCollection_Disable
capability: monitoring/monitoring/disable-data-collection
method: POST
path: /v1/workspaces/{workspaceId}/monitoringItems/{monitoringId}/disableDataCollection
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 830 — DataCollection_Disable

## 1. Moving collection to a new item

Enabling a new Monitoring item fails with `WSMDataCollectionAlreadyEnabledInWorkspace`. The administrator finds the currently enabled item with `fabric/782`, disables it with `fabric/830`, and retries `fabric/831` on the new item.

## 2. Pausing collection during maintenance

Before maintenance on the destination, an administrator calls `fabric/830`. When the work is done, they call `fabric/831`, which reuses the settings still stored in the definition.

## 3. Retiring an item safely

To decommission a Monitoring item, an administrator stops collection with `fabric/830`, checks `properties.dataCollectionState` with `fabric/783`, and then deletes the item with `fabric/740`.
