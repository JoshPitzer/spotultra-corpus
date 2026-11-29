---
plane: Fabric
spotultra_id: "829"
operation_id: Items_CreateMonitoring
capability: monitoring/monitoring/create
method: POST
path: /v1/workspaces/{workspaceId}/monitoringItems
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 829 — Items_CreateMonitoring

## 1. Creating and starting a Monitoring item

A workspace administrator creates a Monitoring item with `fabric/829`, including a `MonitoringV1` definition with its data collection settings, waits for the operation to finish, and then turns collection on with `fabric/831`.

## 2. Provisioning with a pipeline

A provisioning pipeline running as a service principal creates a Monitoring item in each new workspace with `fabric/829`, setting `folderId` and `sensitivityLabelSettings` so the item lands in the right folder with the right label.

## 3. Creating first, configuring later

An engineer creates an empty Monitoring item with only a `displayName` using `fabric/829`, then sends the definition with `fabric/833` once the target Eventhouse configuration is agreed.
