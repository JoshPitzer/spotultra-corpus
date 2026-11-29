---
plane: Fabric
spotultra_id: "555"
operation_id: Items_ListPaginatedReports
capability: reports/paginated-reports/list
method: GET
path: /v1/workspaces/{workspaceId}/paginatedReports
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 555 — Items_ListPaginatedReports

## Use this when

- You want to see every paginated (RDL-style) report that exists in a specific Fabric workspace.
- You need to inventory paginated reports across a workspace's folders as well as its root.
- You want to check whether a workspace contains any paginated reports at all, before building something that depends on one.
- You need each paginated report's ID, display name, description, folder, tags, or sensitivity label without opening the reports individually.
- You want to page through a large workspace's paginated reports using a continuation token.
- You need to limit a listing to the items directly in a workspace, without descending into nested folders.
- You want to filter the listing down to the paginated reports under one specific folder in the workspace.
