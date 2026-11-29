---
plane: Fabric
spotultra_id: "567"
operation_id: Items_ListReports
capability: reports/reports/list
method: GET
path: /v1/workspaces/{workspaceId}/reports
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 567 — Items_ListReports

## Use this when

- You need to see every report that currently exists in a specific Fabric workspace.
- You want to browse reports inside a particular folder of a workspace, using the folder as the starting point instead of the whole workspace.
- You need to page through a large number of reports in a workspace using a continuation token, rather than getting them all in a single unbounded response.
- You want a flat inventory of a workspace's reports (their IDs, names, descriptions, and tags) without pulling each report's full underlying definition.
- You have viewer-level access to the workspace and want to confirm which reports are visible to you at that level.
