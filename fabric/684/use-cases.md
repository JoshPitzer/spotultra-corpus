---
plane: Fabric
spotultra_id: "684"
operation_id: Published_ListDatasources
capability: agents/data-agent/published-list-datasources
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/datasources
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---
# Fabric 684 — Published_ListDatasources

## 1. Auditing which data sources a live data agent uses

A governance reviewer checks which data sources a published DataAgent is actually querying in
production, to confirm it only reaches approved lakehouses.

## 2. Building a UI list of a data agent's connected sources

An application lists the published datasources of a DataAgent to show end users what data the
assistant can answer questions about.
