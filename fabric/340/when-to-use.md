---
plane: Fabric
spotultra_id: "340"
operation_id: Items_UpdateGraphQuerySet
capability: graph/graph-queryset/update
method: PATCH
path: /v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 340 — Items_UpdateGraphQuerySet

## Use this when

- You want to rename a graph queryset without touching its saved queries.
- You need to update a graph queryset's description to better reflect what it's used for.
- You're standardizing naming across a workspace and need to change existing graph querysets' display names.
- You want to correct or clarify a graph queryset's description after it was created.
