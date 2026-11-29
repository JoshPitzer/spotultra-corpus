---
plane: Fabric
spotultra_id: "190"
operation_id: Items_ListDataBuildToolJobs
capability: data-factory/data-build-tool-job/list
method: GET
path: /v1/workspaces/{workspaceId}/dataBuildToolJobs
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 190 — Items_ListDataBuildToolJobs

## 1. Auditing dbt jobs in a workspace

A workspace viewer wants a full inventory of dbt jobs configured in their Fabric workspace before a quarterly review. They call this operation to get every DataBuildToolJob in the workspace, along with each one's display name and OneLake root path, without having to know any item IDs in advance.

## 2. Finding a job's ID to act on it

An engineer knows the display name of a DataBuildToolJob but not its ID, and needs the ID to call a get, update, or delete operation on it. Listing the workspace's DataBuildToolJobs surfaces the matching item and its ID.

## 3. Checking a folder for existing dbt jobs

A workspace owner is organizing items into folders and wants to know which DataBuildToolJob items already live in a particular folder before moving more items in. Passing that folder's ID as `rootFolderId` with `recursive` set to false returns only the DataBuildToolJobs directly inside it.
