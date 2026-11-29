---
plane: Fabric
spotultra_id: "189"
operation_id: Items_UpdateDataAgentDefinition
capability: agents/data-agent/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 189 — Items_UpdateDataAgentDefinition

## Use this when

- You want to replace how a data agent is configured — its data source connections, example queries, or other setup — with a new configuration.
- You've prepared an updated definition for a data agent offline and want to push it live in one call.
- You're restoring a data agent's configuration from a saved backup after a change went wrong.
- You need a data agent's metadata refreshed from a `.platform` file as part of applying its new definition.
- You're copying one data agent's known-good configuration onto another data agent by supplying the same definition content.
