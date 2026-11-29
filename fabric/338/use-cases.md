---
plane: Fabric
spotultra_id: "338"
operation_id: Items_DeleteGraphQuerySet
capability: graph/graph-queryset/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 338 — Items_DeleteGraphQuerySet

## 1. Retiring an unused graph queryset

A workspace owner notices a graph queryset that hasn't been used in months and wants it gone. They call this operation with the item's ID, leaving hardDelete unset so the item is soft-deleted and could still be recovered if needed.

## 2. Permanently purging a graph queryset with sensitive content

A compliance team needs a graph queryset containing sensitive data to be irrecoverably destroyed, not just hidden. They call this operation with hardDelete set to true so the item is permanently removed and cannot be restored.

## 3. Clearing the way for a name to be reused

Someone wants to create a new graph queryset with the same display name as an old one that's no longer needed. They first delete the old graph queryset by ID so the display name is free for the new item.
