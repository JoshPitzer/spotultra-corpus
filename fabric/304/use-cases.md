---
plane: Fabric
spotultra_id: "304"
operation_id: Folders_CreateFolder
capability: workspaces-folders/folders/create
method: POST
path: /v1/workspaces/{workspaceId}/folders
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 304 — Folders_CreateFolder

## 1. Setting up a new workspace's top-level organization

Someone provisioning a new workspace wants items grouped from the start. They create several top-level folders — for example one for each department or project — by calling this operation without a `parentFolderId`, so each folder is created directly under the workspace.

## 2. Adding a subfolder for a new reporting period

A team already organizes its workspace by year and quarter. When a new quarter begins, someone creates a new subfolder inside the current year's folder by supplying that year folder's ID as `parentFolderId`, extending the existing hierarchy.

## 3. Creating a dedicated folder before moving items into it

Before reorganizing a workspace's contents, a person first creates a new folder with the display name they want, intending to move existing items into it afterward once the folder exists.
