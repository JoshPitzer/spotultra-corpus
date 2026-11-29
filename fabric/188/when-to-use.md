---
plane: Fabric
spotultra_id: "188"
operation_id: Items_GetDataAgentDefinition
capability: agents/data-agent/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 188 — Items_GetDataAgentDefinition

## Use this when

- You want to see exactly how a data agent is configured — its data source connections, example queries, and related setup — not just its name and description.
- You need to export a data agent's configuration so it can be reviewed, backed up, or moved elsewhere.
- You're troubleshooting a data agent's behavior and need to inspect its underlying definition content.
- You want to capture a data agent's current configuration before making a change, so you have a copy of what it looked like beforehand.
- You need a data agent's definition content in a particular format that the definition supports.
