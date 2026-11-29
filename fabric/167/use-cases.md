---
plane: Fabric
spotultra_id: "167"
operation_id: Items_ListCopyJobs
capability: data-factory/copy-job/list
method: GET
path: /v1/workspaces/{workspaceId}/copyJobs
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 167 — Items_ListCopyJobs

## 1. Auditing a workspace's copy jobs

A workspace administrator wants a full picture of what data-movement jobs already exist in a workspace before a review meeting. Listing the workspace's CopyJobs, including those in nested folders, gives a complete inventory with each job's display name, description, and folder, without needing to know any job's ID in advance.

## 2. Avoiding a duplicate copy job

A data engineer is about to create a new copy job and wants to make sure a job with the same purpose doesn't already exist under a similar name. Listing the workspace's CopyJobs and scanning the returned display names lets them confirm there's no duplicate before proceeding to create one.

## 3. Finding a copy job's ID to act on it

Someone needs to update, reset, or fetch the definition of a particular copy job but only knows its display name and the workspace it lives in, not its ID. Listing the workspace's CopyJobs, optionally narrowed to a specific folder with `rootFolderId`, returns the matching item's `id`, which can then be used with the operation that needs it.
