---
plane: Fabric
spotultra_id: "214"
operation_id: Items_ListDataflows
capability: dataflows/dataflows/list
method: GET
path: /v1/workspaces/{workspaceId}/dataflows
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 214 — Items_ListDataflows

## Use this when

- You want to see every Dataflow item that exists in a Fabric workspace.
- You need to page through a large number of dataflows in a workspace using a continuation token.
- You want to limit a dataflow listing to one folder rather than the whole workspace and its subfolders.
- You need to filter dataflows to a specific root folder within a workspace.
- You're building an inventory of Dataflow items, including their sensitivity labels and tags, across a workspace.
- You want to confirm a Dataflow item you just created shows up in the workspace's item listing.
