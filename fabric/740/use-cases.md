---
plane: Fabric
spotultra_id: "740"
operation_id: Items_DeleteMonitoring
capability: monitoring/monitoring/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/monitoringItems/{monitoringId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 740 — Items_DeleteMonitoring

## 1. Cleaning up after a test run

A test pipeline creates a Monitoring item with `fabric/829` to validate a definition. When the checks pass, it removes the item with `fabric/740` so the workspace stays clean.

## 2. Stopping collection before removal

An administrator plans to retire a Monitoring item. They first stop data collection with `fabric/830`, confirm the state with `fabric/783`, and then delete the item with `fabric/740`.

## 3. Removing a duplicate item

An audit with `fabric/782` finds two Monitoring items with similar names in one workspace. The owner keeps the one that is collecting data and deletes the other with `fabric/740`.
