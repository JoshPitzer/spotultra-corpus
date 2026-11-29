---
plane: Fabric
spotultra_id: "185"
operation_id: Items_DeleteDataAgent
capability: agents/data-agent/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 185 — Items_DeleteDataAgent

## Use this when

- You want a specific data agent removed from a workspace because it's no longer needed.
- You're cleaning up a workspace and want to get rid of an outdated or duplicate data agent.
- You want a data agent soft-deleted so it can potentially be recovered later, rather than wiped immediately.
- You need a data agent permanently and irrecoverably deleted, with no chance of recovery.
- You're decommissioning a project and want its associated data agent removed as part of the teardown.
