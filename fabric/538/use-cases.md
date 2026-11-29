---
plane: Fabric
spotultra_id: "538"
operation_id: Items_UpdateOperationsAgent
capability: agents/operations-agent/update
method: PATCH
path: /v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 538 — Items_UpdateOperationsAgent

## 1. Renaming an operations agent

Someone set up an operations agent with a placeholder or now-outdated display name and wants it to reflect its actual purpose going forward. Updating the operations agent's `displayName` in place, by its known ID, changes what everyone sees for that item without recreating it or losing its history.

## 2. Refreshing an operations agent's description

An operations agent's description has drifted out of date as its role changed, and someone wants the description to accurately describe what the agent now does, for the benefit of teammates browsing the workspace. Updating just the `description` field corrects this without touching the agent's name, state, or definition.

## 3. Correcting naming after a workspace cleanup

During a review of a workspace's items, someone spots an operations agent whose name doesn't follow the team's naming convention and wants to fix it on the spot. Since the agent's ID is already known from the review, updating its display name directly is the quickest way to bring it into line.
