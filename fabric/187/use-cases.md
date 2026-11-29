---
plane: Fabric
spotultra_id: "187"
operation_id: Items_UpdateDataAgent
capability: agents/data-agent/update
method: PATCH
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 187 — Items_UpdateDataAgent

## 1. Renaming a data agent to reflect its actual purpose

A DataAgent was created with a placeholder name during setup, and now that its role is clear, someone wants to give it a proper display name. They update the DataAgent's `displayName` to the new, meaningful name.

## 2. Updating a data agent's description after scope changes

A DataAgent's original description no longer matches what it's actually used for after some changes to the underlying data sources. Someone updates its `description` field so it accurately reflects the current purpose.

## 3. Standardizing display names across a workspace's data agents

A team is enforcing a naming convention for all DataAgents in a workspace. For each DataAgent that doesn't yet follow the convention, they issue an update changing just the `displayName` to match.
