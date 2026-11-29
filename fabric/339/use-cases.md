---
plane: Fabric
spotultra_id: "339"
operation_id: Items_GetGraphQuerySet
capability: graph/graph-queryset/get
method: GET
path: /v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 339 — Items_GetGraphQuerySet

## 1. Confirming a graph queryset's current details before editing

Before changing a graph queryset, someone wants to see its current display name and description so they know exactly what they're about to modify. They call this operation with the item's ID to fetch its current properties.

## 2. Checking a graph queryset's sensitivity label

A data governance reviewer needs to confirm what sensitivity label, if any, is applied to a specific graph queryset before it's shared more broadly. They call this operation to read the item's current sensitivityLabel field.

## 3. Verifying a graph queryset still exists

An automated process holds the ID of a graph queryset it created earlier and wants to confirm the item is still present before running further steps against it. It calls this operation and treats an ItemNotFound response as confirmation the item is gone.
