---
plane: Fabric
spotultra_id: "833"
operation_id: Items_UpdateMonitoringDefinition
capability: monitoring/monitoring/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/monitoringItems/{monitoringId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 833 — Items_UpdateMonitoringDefinition

## Use this when

- I want to change what a Monitoring item collects or where it sends the data.
- I'm deploying a Monitoring definition from source control.
- I want to enable the Operations Agent on a Monitoring item.
- I created a Monitoring item without a definition and now want to configure it.
