---
plane: Fabric
spotultra_id: "830"
operation_id: DataCollection_Disable
capability: monitoring/monitoring/disable-data-collection
method: POST
path: /v1/workspaces/{workspaceId}/monitoringItems/{monitoringId}/disableDataCollection
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 830 — DataCollection_Disable

## Use this when

- I want to stop a Monitoring item from collecting data without deleting it.
- I need to free up data collection so another Monitoring item in the workspace can be enabled.
- I'm pausing collection during maintenance and will turn it back on later.
