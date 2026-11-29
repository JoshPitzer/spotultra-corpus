---
plane: Fabric
spotultra_id: "337"
operation_id: Items_CreateGraphQuerySet
capability: graph/graph-queryset/create
method: POST
path: /v1/workspaces/{workspaceId}/graphQuerySets
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 337 — Items_CreateGraphQuerySet

## Use this when

- You need to provision a brand-new graph queryset in a workspace before anyone can save queries to it.
- You want to create a graph queryset and populate it with query content in the same step, using a supplied definition.
- You're setting up a workspace from scratch and need to add its first graph queryset item.
- You want a new graph queryset to carry a specific sensitivity label as soon as it's created.
- You're scripting workspace setup and need to create graph querysets programmatically rather than through the UI.
