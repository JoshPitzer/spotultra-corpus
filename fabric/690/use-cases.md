---
plane: Fabric
spotultra_id: "690"
operation_id: Staging_ListDatasources
capability: agents/data-agent/staging-list-datasources
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---
# Fabric 690 — Staging_ListDatasources

## 1. Reviewing draft data source changes before publishing

A data agent author lists the staging datasources to see what has been added or removed in the
draft configuration before deciding to publish it live.
