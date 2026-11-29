---
plane: Fabric
spotultra_id: "723"
operation_id: Items_Get_Upstream_Relations_(beta)
capability: fabric-items/item-relations/get-upstream-relations
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/relations/upstream?beta=true
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---
# Fabric 723 — Items_Get_Upstream_Relations_(beta)

## 1. Tracing a report's data sources

An analyst checks a report's upstream relations to trace back through semantic models to the
lakehouses and other items it ultimately depends on.
