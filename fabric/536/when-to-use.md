---
plane: Fabric
spotultra_id: "536"
operation_id: Items_DeleteOperationsAgent
capability: agents/operations-agent/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 536 — Items_DeleteOperationsAgent

## Use this when

- You've identified a specific operations agent you no longer need and want it removed from the workspace.
- You want to retire an operations agent but keep the option to recover it later, so you want it moved out of active use rather than permanently erased.
- You need to permanently and irreversibly delete an operations agent, with no possibility of recovery.
- You're cleaning up a workspace's item inventory and one of the items to remove is an operations agent whose ID you already have.
- You created a test or throwaway operations agent and now want to get rid of it once you're done with it.
- You're decommissioning an operations agent because its monitoring configuration is obsolete or being replaced by a new one.
