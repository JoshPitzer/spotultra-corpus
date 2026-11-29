---
plane: Fabric
spotultra_id: "700"
operation_id: Staging_CreateDatasource
capability: agents/data-agent/create-datasource
method: POST
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---
# Fabric 700 — Staging_CreateDatasource

## 1. Connecting a new lakehouse to a data agent

An author creates a new staging datasource pointing at a lakehouse's tables so the DataAgent can
begin answering questions about that data once published.
