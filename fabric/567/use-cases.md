---
plane: Fabric
spotultra_id: "567"
operation_id: Items_ListReports
capability: reports/reports/list
method: GET
path: /v1/workspaces/{workspaceId}/reports
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 567 — Items_ListReports

## 1. Auditing all reports in a workspace

A workspace viewer wants a full inventory of every report currently published in a Fabric workspace, including reports tucked away in nested folders, so they can check what exists before reorganizing content. Calling this operation with the workspace ID and the default recursive listing returns all of them.

## 2. Reviewing reports in one folder only

A team keeps reports organized into a specific folder inside a shared workspace and wants to see only what's in that folder, not the rest of the workspace. Supplying that folder's ID as `rootFolderId` (optionally with `recursive` set to false) scopes the listing to that folder.

## 3. Paging through a large workspace's reports

A workspace has grown to contain more reports than fit in a single response page. A caller retrieves the first page, then uses the `continuationToken` returned in the response to fetch subsequent pages until no token remains.
