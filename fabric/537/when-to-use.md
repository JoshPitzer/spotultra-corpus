---
plane: Fabric
spotultra_id: "537"
operation_id: Items_GetOperationsAgent
capability: agents/operations-agent/get
method: GET
path: /v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 537 — Items_GetOperationsAgent

## Use this when

- You know which OperationsAgent you're interested in and want to see its current details.
- You want to check whether a specific OperationsAgent is currently active or inactive.
- You need an OperationsAgent's display name, description, or ID to confirm you're looking at the right item.
- You want to see which folder an OperationsAgent lives in within its workspace.
- You need to check the sensitivity label or applied tags on a specific OperationsAgent.
- You want to confirm an OperationsAgent's default identity before running or configuring it.
- You already have an OperationsAgent's ID and just need its up-to-date properties, without listing everything else in the workspace.
