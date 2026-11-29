---
plane: Fabric
spotultra_id: "187"
operation_id: Items_UpdateDataAgent
capability: agents/data-agent/update
method: PATCH
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 187 — Items_UpdateDataAgent

## Use this when

- You want to rename an existing data agent to something more descriptive or accurate.
- You need to update a data agent's description so it's clearer what the agent is for.
- You're standardizing naming across a workspace's data agents and need to change one or more of their display names.
- You want to correct a typo or outdated wording in a data agent's name or description without touching its underlying configuration.
