---
plane: Fabric
spotultra_id: "303"
operation_id: Folders_ListFolders
capability: workspaces-folders/folders/list
method: GET
path: /v1/workspaces/{workspaceId}/folders
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 303 — Folders_ListFolders

## 1. Reviewing a workspace's folder structure

Someone joining a project wants to understand how a workspace's items are organized before adding new work to it. They list the workspace's folders to see the full nested hierarchy — for example a top-level "Sales" folder containing yearly and quarterly subfolders — so they know where things belong.

## 2. Browsing the direct contents of one folder

A person is exploring a workspace with a deep folder tree and only wants to see what sits immediately inside one particular folder, not everything nested further down. They call this operation with `rootFolderId` set to that folder and `recursive` set to false, getting back just its direct child folders.

## 3. Paging through a large folder hierarchy

An operator is working with a workspace that has grown to contain many folders. They list the folders and, seeing a `continuationToken` in the response, use it to retrieve the next page, repeating until no continuation token remains and they have the complete set.
