---
plane: Fabric
spotultra_id: "184"
operation_id: Items_CreateDataAgent
capability: agents/data-agent/create
method: POST
path: /v1/workspaces/{workspaceId}/dataAgents
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 184 — Items_CreateDataAgent

## Use this when

- You want to stand up a brand-new data agent in a workspace so people can query data conversationally.
- You need a data agent created with a specific display name and description from the start.
- You want the new data agent placed inside a particular workspace folder instead of the workspace root.
- You already have a data agent's configuration prepared and want to create the item pre-populated with that definition instead of building it from scratch afterward.
- You need a sensitivity label applied to the data agent at the moment it's created.
- You're setting up a workspace's data agent for the first time and confirmed there isn't already one that serves the same purpose.
