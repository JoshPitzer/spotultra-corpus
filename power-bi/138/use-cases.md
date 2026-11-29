---
plane: PowerBI
spotultra_id: "138"
operation_id: Groups_AssignToDataflowStorage
capability: workspaces-folders/dataflow-storage-assignment/assign-dataflow-storage
method: POST
path: /v1.0/myorg/groups/{groupId}/AssignToDataflowStorage
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 138 — Groups_AssignToDataflowStorage

## 1. Linking a new workspace to the organization's data lake storage

An organization has enabled a Power BI dataflow storage account backed by Azure Data Lake Storage Gen2 so it can access dataflow data directly. A workspace admin calls this operation with the workspace's ID and the storage account's ID so dataflows in that workspace begin storing data there.

## 2. Moving a workspace to a different dataflow storage account

A workspace is currently linked to one dataflow storage account, but the organization consolidates onto a different, newly enabled account. The workspace admin calls this operation with the new account's ID to change the workspace's link to the new storage account.

## 3. Detaching a workspace from its dataflow storage account

A workspace no longer needs its dataflows tied to an external storage account. The workspace admin calls this operation supplying the empty GUID `00000000-0000-0000-0000-000000000000` as `dataflowStorageId`, clearing the workspace's dataflow storage assignment.
