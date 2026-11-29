---
plane: Fabric
spotultra_id: "182"
operation_id: Items_ListDashboards
capability: dashboards/dashboards/list
method: GET
path: /v1/workspaces/{workspaceId}/dashboards
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 182 — Items_ListDashboards

## 1. Inventorying dashboards in a Fabric workspace

A workspace viewer wants a complete list of dashboard items in a Fabric workspace, including their folder and tag metadata. This operation returns that list by workspace ID, paging through results with a continuation token if there are many.

## 2. Listing dashboards inside one folder

A user organizing content wants to see only the dashboards inside a specific folder within a workspace, not the whole workspace tree. This operation, called with `recursive` set to false and `rootFolderId` set to that folder, returns just that folder's dashboards.

## 3. Checking sensitivity labels across dashboards

A workspace viewer wants to review which dashboards in a Fabric workspace carry a sensitivity label before sharing workspace access more broadly. This operation returns each dashboard's `sensitivityLabel` field alongside its name and ID.
