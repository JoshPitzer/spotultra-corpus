---
plane: Fabric
spotultra_id: "829"
operation_id: Items_CreateMonitoring
capability: monitoring/monitoring/create
method: POST
path: /v1/workspaces/{workspaceId}/monitoringItems
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 829 — Items_CreateMonitoring

## Use this when

- I want to add a Monitoring item to a workspace.
- I want to create a Monitoring item with its definition in one call.
- I'm provisioning workspaces with automation and need a Monitoring item in each.
- I want to place a new Monitoring item in a specific folder with a sensitivity label.
