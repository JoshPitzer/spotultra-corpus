---
plane: Fabric
spotultra_id: "537"
operation_id: Items_GetOperationsAgent
capability: agents/operations-agent/get
method: GET
path: /v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 537 — Items_GetOperationsAgent

## 1. Confirming an OperationsAgent's status

A workspace member has an OperationsAgent's ID from an earlier listing or notification and wants to know right now whether it is active or inactive before relying on it. Getting the specific OperationsAgent by ID returns its current `state` directly, without pulling the full list of agents in the workspace.

## 2. Verifying item details before making a change

Someone is about to update or remove an OperationsAgent and wants to double-check its display name, description, and folder location first, to make sure they have the right item. Fetching the OperationsAgent by ID confirms these details before any change is made.

## 3. Checking governance details on a known agent

A person responsible for a workspace's data governance wants to confirm the sensitivity label and tags currently applied to a particular OperationsAgent they already know by ID. Getting that OperationsAgent's properties surfaces its sensitivity label and tag list directly.
