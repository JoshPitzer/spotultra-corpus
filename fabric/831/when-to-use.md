---
plane: Fabric
spotultra_id: "831"
operation_id: DataCollection_Enable
capability: monitoring/monitoring/enable-data-collection
method: POST
path: /v1/workspaces/{workspaceId}/monitoringItems/{monitoringId}/enableDataCollection
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 831 — DataCollection_Enable

## Use this when

- I've created or configured a Monitoring item and want it to start collecting data.
- I want to resume collection after disabling it.
- I'm switching which Monitoring item in a workspace collects data.
