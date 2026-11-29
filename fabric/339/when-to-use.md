---
plane: Fabric
spotultra_id: "339"
operation_id: Items_GetGraphQuerySet
capability: graph/graph-queryset/get
method: GET
path: /v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 339 — Items_GetGraphQuerySet

## Use this when

- You already know a graph queryset's item ID and need its current display name, description, or other properties.
- You want to confirm a graph queryset still exists and check its sensitivity label before using it.
- You need to look up which folder or workspace a specific graph queryset currently lives in.
- You want to check a graph queryset's default identity before running its queries.
