---
plane: Fabric
spotultra_id: "684"
operation_id: Published_ListDatasources
capability: agents/data-agent/published-list-datasources
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/datasources
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---
# Fabric 684 — Published_ListDatasources

## Use this when

- You want to see which data sources a DataAgent is actively using in its published, live configuration.
- You are auditing or displaying a data agent's current data connections to end users.
- You are not interested in unpublished draft changes.
