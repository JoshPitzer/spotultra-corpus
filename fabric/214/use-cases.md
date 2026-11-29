---
plane: Fabric
spotultra_id: "214"
operation_id: Items_ListDataflows
capability: dataflows/dataflows/list
method: GET
path: /v1/workspaces/{workspaceId}/dataflows
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 214 — Items_ListDataflows

## 1. Building a catalog of dataflows across a workspace's folders

A governance tool needs to enumerate every Dataflow item in a workspace, including those nested in subfolders, so it lists dataflows recursively and pages through the results with the continuation token.

## 2. Reviewing dataflows in one specific folder

A workspace organized by department wants to see only the dataflows filed under one team's folder, so the listing is scoped to that `rootFolderId` with recursion turned off.

## 3. Checking sensitivity labels applied to dataflows

A compliance reviewer wants to confirm which dataflows in a workspace carry a sensitivity label, so they list the workspace's dataflows and inspect the `sensitivityLabel` on each entry.
