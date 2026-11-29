---
plane: Fabric
spotultra_id: "168"
operation_id: Items_CreateCopyJob
capability: data-factory/copy-job/create
method: POST
path: /v1/workspaces/{workspaceId}/copyJobs
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 168 — Items_CreateCopyJob

## 1. Starting a new data-movement task from scratch

A data engineer needs a new place in the workspace to configure a data-copy task between a source and a destination. Creating a CopyJob with just a display name and description gives them an empty item they can define and populate afterward.

## 2. Deploying a fully configured copy job in one step

A team has a copy job's configuration already prepared — its activities, job mode, and platform metadata — and wants to bring it into a workspace ready to run without a separate configuration step. Creating the CopyJob with its public `definition` supplied up front produces a fully configured item in a single call.

## 3. Organizing a new copy job into a specific folder

An administrator is setting up a workspace with a folder structure for different data domains and wants a new copy job to land directly in the correct folder rather than at the workspace root. Creating the CopyJob with a `folderId` places it there immediately.
