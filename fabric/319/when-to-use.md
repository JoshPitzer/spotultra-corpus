---
plane: Fabric
spotultra_id: "319"
operation_id: Items_ListGraphModels
capability: graph/graph-model/list
method: GET
path: /v1/workspaces/{workspaceId}/graphModels
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 319 — Items_ListGraphModels

## Use this when

- You want to see every graph model that exists in a workspace.
- You need to find a graph model's ID before you can retrieve, update, or query it, and you only know its name or the workspace it lives in.
- You want to check whether a particular graph model has already been created in a workspace.
- You need to build an inventory or catalog of the graph models available across a workspace, including ones in subfolders.
- You want to list only the graph models sitting directly in one folder, without pulling in items from nested folders beneath it.
- You are paging through a large set of graph models and need the next batch of results using a continuation token.
- You want to check a graph model's sensitivity label or description without opening each item individually.
