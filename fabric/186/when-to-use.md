---
plane: Fabric
spotultra_id: "186"
operation_id: Items_GetDataAgent
capability: agents/data-agent/get
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 186 — Items_GetDataAgent

## Use this when

- You already know a data agent's ID and want its current display name, description, and other properties.
- You need to check whether a specific data agent has been published, by seeing whether it has a published description.
- You want to confirm a data agent's current folder location or sensitivity label before making a change to it.
- You're verifying a data agent still exists and is reachable before running another operation against it.
- You need a data agent's default identity or applied tags for a single, already-identified item.
