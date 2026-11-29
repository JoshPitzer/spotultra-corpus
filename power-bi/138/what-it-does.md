---
plane: PowerBI
spotultra_id: "138"
operation_id: Groups_AssignToDataflowStorage
capability: workspaces-folders/dataflow-storage-assignment/assign-dataflow-storage
method: POST
path: /v1.0/myorg/groups/{groupId}/AssignToDataflowStorage
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 138 — Groups_AssignToDataflowStorage

## Operation

POST `/v1.0/myorg/groups/{groupId}/AssignToDataflowStorage` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation assigns a specific, already-identified workspace to a specific Power BI dataflow storage account (an Azure Data Lake Storage Gen2 account configured for dataflow data). The caller supplies the workspace ID in the path (`groupId`) and the target dataflow storage account's ID in the request body. Once assigned, dataflows created in that workspace store their data in the linked storage account instead of Power BI's internal storage.

The same operation also removes the workspace's link to a dataflow storage account: supplying the empty GUID `00000000-0000-0000-0000-000000000000` as `dataflowStorageId` unassigns the workspace from whatever dataflow storage account it currently uses. The Power BI dataflow storage account targeted by an assignment must already be enabled before this operation can link a workspace to it.

## What it returns or changes

On success, the operation returns 200 OK with no response body. The tenant-state change is that the specified workspace's dataflow storage account link is set to the account named by `dataflowStorageId`, or cleared entirely if the empty GUID is supplied. The request body carries exactly one field, `dataflowStorageId`, which is required and determines the outcome.

## Who can call it and at what scope

This operation is scoped to a single workspace identified by its ID in the path; it does not act tenant-wide and does not affect other workspaces. Per the spec, the user must be an admin on the specified workspace, and the target Power BI dataflow storage account must be enabled. The required scopes are StorageAccount.ReadWrite.All and Workspace.ReadWrite.All.

## Limitations

None stated beyond the precondition that the dataflow storage account must already be enabled before a workspace can be assigned to it.
