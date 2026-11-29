---
plane: Fabric
spotultra_id: "693"
operation_id: Staging_ListDatasourceFewshots
capability: agents/data-agent/staging-list-datasource-fewshots
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/fewshots
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---
# Fabric 693 — Staging_ListDatasourceFewshots

## 1. Reviewing draft example tuning before publishing

A prompt engineer lists the staging fewshots for a datasource to review every draft example that
will go live once the DataAgent is published.
