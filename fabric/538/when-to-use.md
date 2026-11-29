---
plane: Fabric
spotultra_id: "538"
operation_id: Items_UpdateOperationsAgent
capability: agents/operations-agent/update
method: PATCH
path: /v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 538 — Items_UpdateOperationsAgent

## Use this when

- You need to rename an operations agent you already know the ID of.
- You want to update an operations agent's description so it better reflects what it's for.
- You're cleaning up naming across a workspace and need to correct an operations agent's display name.
- You want to add or refine an operations agent's description without touching anything else about it.
- You've identified a specific operations agent and just need to change its name or description, not its state, definition, or any other item.
- You want to update an operations agent's display name or description in place, without recreating the item.
