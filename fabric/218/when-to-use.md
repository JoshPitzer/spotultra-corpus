---
plane: Fabric
spotultra_id: "218"
operation_id: Items_UpdateDataflow
capability: dataflows/dataflows/update
method: PATCH
path: /v1/workspaces/{workspaceId}/dataflows/{dataflowId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 218 — Items_UpdateDataflow

## Use this when

- You want to rename an existing Dataflow item.
- You need to update a Dataflow item's description to better reflect what it does.
- You already know which Dataflow item needs a new display name or description and want to change it in place, without touching its underlying query logic.
- You're standardizing naming conventions across dataflows in a workspace and need to rename them one at a time.
- You want to confirm a Dataflow item's new display name and description by seeing them returned in the update response.
