---
plane: Fabric
spotultra_id: "555"
operation_id: Items_ListPaginatedReports
capability: reports/paginated-reports/list
method: GET
path: /v1/workspaces/{workspaceId}/paginatedReports
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 555 — Items_ListPaginatedReports

## 1. Taking inventory of a workspace's paginated reports

A workspace administrator wants a full list of the paginated (RDL) reports living in a workspace before deciding what to migrate or archive. Listing the workspace's paginated reports returns each one's ID, display name, description, and folder, giving the administrator the inventory needed to plan next steps.

## 2. Confirming a paginated report landed in the right folder

After publishing a paginated report into a specific folder within a workspace, someone wants to confirm it's actually there. Listing the paginated reports and filtering to that `rootFolderId` shows whether the expected report appears among the results.

## 3. Paging through a large workspace's paginated reports

An automation script needs to process every paginated report in a workspace that has more items than fit in a single response. It follows the `continuationToken` returned on each call to retrieve subsequent pages until no token remains, ensuring nothing is missed.
