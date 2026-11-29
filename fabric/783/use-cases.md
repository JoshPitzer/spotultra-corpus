---
plane: Fabric
spotultra_id: "783"
operation_id: Items_GetMonitoring
capability: monitoring/monitoring/get
method: GET
path: /v1/workspaces/{workspaceId}/monitoringItems/{monitoringId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 783 — Items_GetMonitoring

## 1. Confirming data collection was turned on

After calling `fabric/831`, an automation reads the item with `fabric/783` and checks that `properties.dataCollectionState` is `Enabled` before reporting success.

## 2. Checking an item before editing its definition

An engineer reads the Monitoring item with `fabric/783` to confirm the right item and its label, then exports its definition with `fabric/832` to edit it.

## 3. Verifying a rename

After renaming a Monitoring item with `fabric/803`, a script calls `fabric/783` to confirm the new `displayName` and `description`.
