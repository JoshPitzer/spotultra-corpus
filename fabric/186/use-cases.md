---
plane: Fabric
spotultra_id: "186"
operation_id: Items_GetDataAgent
capability: agents/data-agent/get
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 186 — Items_GetDataAgent

## 1. Checking the current details of a known data agent

Someone already has a DataAgent's item ID from a previous listing and wants its full current details — display name, description, folder, sensitivity label — before deciding what to do next. They fetch the single item directly by ID.

## 2. Confirming whether a data agent has been published

A team wants to know if a particular DataAgent has already been published, since a published description only appears once it has. They retrieve the item and check whether the published description is present.

## 3. Verifying a data agent still exists before updating it

Before renaming or reconfiguring a DataAgent, someone wants to confirm it still exists and they can still see it. They call get on its ID; an `ItemNotFound` response tells them it no longer exists or is no longer visible to them.
