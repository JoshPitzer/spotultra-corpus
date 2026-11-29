---
plane: Fabric
spotultra_id: "336"
operation_id: Items_ListGraphQuerySets
capability: graph/graph-queryset/list
method: GET
path: /v1/workspaces/{workspaceId}/graphQuerySets
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 336 — Items_ListGraphQuerySets

## Use this when

- You want to see every graph queryset that currently exists in a workspace.
- You need to build a picker or inventory of graph querysets before letting someone choose one to open or edit.
- You want to check whether a graph queryset with a particular name already exists in a workspace before creating a new one.
- You're auditing a workspace's contents and need the full list of graph queryset items, including ones tucked away in subfolders.
- You want to list only the graph querysets sitting directly in one folder, without pulling in items from its subfolders.
- You need to page through a large workspace's graph querysets a batch at a time using a continuation token.
