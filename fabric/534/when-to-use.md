---
plane: Fabric
spotultra_id: "534"
operation_id: Items_ListOperationsAgents
capability: agents/operations-agent/list
method: GET
path: /v1/workspaces/{workspaceId}/operationsAgents
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 534 — Items_ListOperationsAgents

## Use this when

- You want to see which operations agents exist in a particular Fabric workspace.
- You need to find an operations agent's item ID by its display name before working with it further.
- You want to check whether an operations agent in a workspace is currently active or inactive.
- You're auditing a workspace's contents and want the full inventory of operations agents it contains, including those in nested folders.
- You want to list only the operations agents in one specific folder of a workspace, rather than the whole workspace.
- You need to page through a large set of operations agents in a workspace using a continuation token.
- You want to see which sensitivity label or tags have been applied to the operations agents in a workspace.
