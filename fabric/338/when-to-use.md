---
plane: Fabric
spotultra_id: "338"
operation_id: Items_DeleteGraphQuerySet
capability: graph/graph-queryset/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 338 — Items_DeleteGraphQuerySet

## Use this when

- You need to remove a graph queryset that's no longer needed from a workspace.
- You want to soft-delete a graph queryset so it can potentially be recovered later, rather than losing it outright.
- You need to permanently and irreversibly remove a graph queryset, for example to free up a name or purge sensitive content.
- You're cleaning up a workspace and need to remove graph querysets one at a time by their item ID.
