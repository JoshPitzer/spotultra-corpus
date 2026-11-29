---
plane: Fabric
spotultra_id: "489"
operation_id: Items_ListMountedDataFactories
capability: data-factory/mounted-data-factory/list
method: GET
path: /v1/workspaces/{workspaceId}/mountedDataFactories
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 489 — Items_ListMountedDataFactories

## 1. Auditing a workspace's mounted data factories

A workspace owner wants to know exactly which Azure Data Factory instances have been mounted into their Fabric workspace so far. They call this operation against the workspace and review the returned list of mounted data factories, checking display names and descriptions against what they expect to be there.

## 2. Checking a folder before mounting another data factory

Before mounting a new Azure Data Factory into a specific folder of a workspace, a person first wants to confirm what is already mounted in that folder so they avoid creating a duplicate or a naming clash. They call this operation with the `rootFolderId` set to that folder and `recursive` set to false, and review the results.

## 3. Paging through a large workspace inventory

Someone is building a complete inventory of mounted data factories across a workspace that has many items spread across many folders. They call this operation, and each time the response includes a continuation token they call it again with that token to retrieve the next page, until the full list has been collected.
