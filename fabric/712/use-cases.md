---
plane: Fabric
spotultra_id: "712"
operation_id: Items_ListPlans
capability: plans/plans/list-plans
method: GET
path: /v1/workspaces/{workspaceId}/plans
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---
# Fabric 712 — Items_ListPlans

## 1. Inventorying a workspace's plans

An administrator lists every plan in a workspace to build an inventory before a governance
review, optionally scoped to one folder with `rootFolderId`.
