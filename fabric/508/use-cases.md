---
plane: Fabric
spotultra_id: "508"
operation_id: Items_ListNotebooks
capability: notebook/notebook/list
method: GET
path: /v1/workspaces/{workspaceId}/notebooks
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 508 — Items_ListNotebooks

## 1. Building a workspace notebook inventory

A data engineering lead wants a current list of every notebook in a workspace, with its display name, description, and sensitivity label, to keep an internal catalog up to date. Listing the workspace's notebooks in one call (paging as needed) supplies exactly that data.

## 2. Finding a notebook's ID before acting on it

A caller knows a notebook by its display name but needs its ID to call a get, update, delete, or definition operation against it. Listing the workspace's notebooks and matching on `displayName` is the way to resolve that ID.

## 3. Scoping an audit to one folder of a workspace

A workspace administrator organizes notebooks into folders and wants to check just the notebooks sitting directly inside one particular folder, without pulling in notebooks nested in that folder's own subfolders. Setting `rootFolderId` to that folder and `recursive` to false returns exactly that narrower set.
