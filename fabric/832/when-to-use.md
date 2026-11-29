---
plane: Fabric
spotultra_id: "832"
operation_id: Items_GetMonitoringDefinition
capability: monitoring/monitoring/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/monitoringItems/{monitoringId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 832 — Items_GetMonitoringDefinition

## Use this when

- I want to see a Monitoring item's data collection settings and other definition parts.
- I need to export a Monitoring definition to source control or another workspace.
- I'm about to update a Monitoring definition and want the current version as a starting point.
