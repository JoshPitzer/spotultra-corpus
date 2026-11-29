---
plane: Fabric
spotultra_id: "740"
operation_id: Items_DeleteMonitoring
capability: monitoring/monitoring/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/monitoringItems/{monitoringId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 740 — Items_DeleteMonitoring

## Use this when

- I no longer need a Monitoring item and want to remove it from the workspace.
- I'm cleaning up test Monitoring items created by automation.
- I want to replace a Monitoring item with a new one built from a different definition.
