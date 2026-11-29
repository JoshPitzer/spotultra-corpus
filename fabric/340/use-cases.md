---
plane: Fabric
spotultra_id: "340"
operation_id: Items_UpdateGraphQuerySet
capability: graph/graph-queryset/update
method: PATCH
path: /v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 340 — Items_UpdateGraphQuerySet

## 1. Renaming a graph queryset for clarity

A team realizes their graph queryset's original name is confusing to new members. They call this operation with a new displayName so the item is easier to find and understand, without touching any of its saved queries.

## 2. Updating a graph queryset's description after scope changes

As a graph queryset's purpose evolves, its original description no longer matches what it's used for. Someone calls this operation with an updated description so the item's metadata stays accurate.

## 3. Standardizing display names across a workspace

A workspace owner is applying a consistent naming convention to all items. For each graph queryset that doesn't match the convention, they call this operation with the corrected displayName.
