---
plane: Fabric
spotultra_id: "782"
operation_id: Items_ListMonitoringItems
capability: monitoring/monitoring/list
method: GET
path: /v1/workspaces/{workspaceId}/monitoringItems
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 782 — Items_ListMonitoringItems

## 1. Finding the item that collects data

Only one Monitoring item per workspace can collect data. Before enabling a new one, an administrator lists the workspace's items with `fabric/782`, finds the entry whose `properties.dataCollectionState` is `Enabled`, and disables it with `fabric/830`.

## 2. Inventory across folders

A governance script calls `fabric/782` for each workspace, following the continuation token, and records each Monitoring item's name, folder and sensitivity label.

## 3. Listing one project's items

A team keeps its items in a project folder. They call `fabric/782` with `rootFolderId` set to that folder and `recursive=false` to get only the Monitoring items directly inside it, then read each one with `fabric/783`.
