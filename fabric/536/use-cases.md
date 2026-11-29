---
plane: Fabric
spotultra_id: "536"
operation_id: Items_DeleteOperationsAgent
capability: agents/operations-agent/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 536 — Items_DeleteOperationsAgent

## 1. Retiring an obsolete monitoring agent

A team built an operations agent to watch a data pipeline that has since been replaced or decommissioned. The agent is no longer relevant and is just cluttering the workspace's item list. Deleting it (by default, a soft delete) removes it from active use while leaving room to recover it if that turns out to be premature.

## 2. Cleaning up a test agent after experimentation

Someone created an operations agent in a workspace to try out its monitoring and alerting capabilities. Once the experiment is finished and the agent served its purpose, they want it gone permanently rather than lingering and counting against the workspace's item limit. Passing `hardDelete=true` removes it for good, with no recovery option.

## 3. Removing an agent as part of workspace cleanup

An administrator is tidying up a workspace that has accumulated unused items, and one of the items flagged for removal is a specific operations agent identified by its ID during an inventory review. This operation deletes that one item without touching anything else in the workspace.
